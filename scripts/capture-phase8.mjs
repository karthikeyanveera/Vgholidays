import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9224; // dedicated port
const USER_DATA = path.join(process.env.TEMP, 'chrome-cdp-phase8-' + Date.now());

const ROUTES = [
  { name: 'home', url: 'http://localhost:3000/' },
  { name: 'packages', url: 'http://localhost:3000/packages' },
  { name: 'manali-escape', url: 'http://localhost:3000/packages/manali-escape' },
  { name: 'group-tours', url: 'http://localhost:3000/group-tours' },
];

const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812, isMobile: true, hasTouch: true, reducedMotion: false },
  { name: 'mobile-390', width: 390, height: 844, isMobile: true, hasTouch: true, reducedMotion: false },
  { name: 'tablet-768', width: 768, height: 1024, isMobile: false, hasTouch: true, reducedMotion: false },
  { name: 'desktop-1440', width: 1440, height: 900, isMobile: false, hasTouch: false, reducedMotion: false },
  { name: 'desktop-reduced-motion', width: 1440, height: 900, isMobile: false, hasTouch: false, reducedMotion: true },
];

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
  }

  async connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.onopen = () => resolve();
      this.ws.onerror = (err) => reject(err);
      this.ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.id && this.callbacks.has(msg.id)) {
            const { resolve, reject } = this.callbacks.get(msg.id);
            this.callbacks.delete(msg.id);
            if (msg.error) reject(new Error(msg.error.message));
            else resolve(msg.result);
          }
        } catch (e) {}
      };
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      const timeout = setTimeout(() => {
        if (this.callbacks.has(id)) {
          this.callbacks.delete(id);
          reject(new Error(`Timeout waiting for ${method} (${id})`));
        }
      }, 25000);

      this.callbacks.set(id, {
        resolve: (val) => {
          clearTimeout(timeout);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timeout);
          reject(err);
        },
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws) {
      try {
        this.ws.close();
      } catch (e) {}
    }
  }
}

async function run() {
  const outDir = path.resolve('screenshots/phase8');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  console.log(`Starting headless Chrome on port ${PORT}...`);
  const chromeProcess = spawn(
    CHROME_PATH,
    [
      `--remote-debugging-port=${PORT}`,
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-first-run',
      '--no-default-browser-check',
      `--user-data-dir=${USER_DATA}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(400);
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      if (res.ok) {
        const list = await res.json();
        if (list.length > 0 && list[0].webSocketDebuggerUrl) {
          wsUrl = list[0].webSocketDebuggerUrl;
          break;
        }
      }
    } catch (e) {}
  }

  if (!wsUrl) {
    chromeProcess.kill();
    throw new Error('Could not connect to Chrome debugger endpoint');
  }

  const client = new CDPClient(wsUrl);
  await client.connect();
  console.log('Connected to Chrome DevTools Protocol.');

  await client.send('Page.enable');
  await client.send('Runtime.enable');

  const report = [];

  for (const route of ROUTES) {
    console.log(`\n========================================`);
    console.log(`Testing Route: ${route.name} (${route.url})`);
    console.log(`========================================`);

    for (const vp of VIEWPORTS) {
      console.log(`-> Viewport: ${vp.name} (${vp.width}x${vp.height})`);

      await client.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.isMobile,
      });

      if (vp.reducedMotion) {
        await client.send('Emulation.setEmulatedMedia', {
          features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
        });
      } else {
        await client.send('Emulation.setEmulatedMedia', {
          features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
        });
      }

      await client.send('Page.navigate', { url: route.url });
      await sleep(2500);

      // Scroll trigger lazy elements
      await client.send('Runtime.evaluate', {
        expression: `
          new Promise(resolve => {
            window.scrollTo(0, document.body.scrollHeight / 3);
            setTimeout(() => {
              window.scrollTo(0, (document.body.scrollHeight * 2) / 3);
              setTimeout(() => {
                window.scrollTo(0, 0);
                setTimeout(resolve, 600);
              }, 400);
            }, 400);
          })
        `,
        awaitPromise: true,
      });

      // Check overflow & broken images
      const metrics = await client.send('Runtime.evaluate', {
        expression: `
          (() => {
            const docEl = document.documentElement;
            const body = document.body;
            const scrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
            const innerWidth = window.innerWidth;
            const hasHorizontalOverflow = scrollWidth > (innerWidth + 2);

            const images = Array.from(document.querySelectorAll('img')).map(img => ({
              src: img.src,
              complete: img.complete,
              naturalWidth: img.naturalWidth,
              broken: img.complete && img.naturalWidth === 0
            }));

            const brokenImages = images.filter(i => i.broken);
            return {
              scrollWidth,
              innerWidth,
              hasHorizontalOverflow,
              brokenCount: brokenImages.length,
            };
          })()
        `,
        returnByValue: true,
      });

      // Fullpage screenshot
      const doc = await client.send('DOM.getDocument', { depth: -1 });
      const box = await client.send('DOM.getBoxModel', { nodeId: doc.root.nodeId });
      const fullHeight = Math.min(box.model.height, 12000);

      const screenshot = await client.send('Page.captureScreenshot', {
        format: 'png',
        clip: {
          x: 0,
          y: 0,
          width: vp.width,
          height: Math.min(fullHeight, 4000), // capture generous fold
          scale: 1,
        },
        captureBeyondViewport: true,
      });

      const filename = `${route.name}-${vp.name}.png`;
      const filePath = path.join(outDir, filename);
      fs.writeFileSync(filePath, Buffer.from(screenshot.data, 'base64'));

      console.log(`   Captured: ${filename} (Overflow: ${metrics.result.value.hasHorizontalOverflow}, Broken Images: ${metrics.result.value.brokenCount})`);
      report.push({
        route: route.name,
        viewport: vp.name,
        filename,
        hasHorizontalOverflow: metrics.result.value.hasHorizontalOverflow,
        brokenCount: metrics.result.value.brokenCount,
      });
    }
  }

  client.close();
  chromeProcess.kill();

  fs.writeFileSync(
    path.join(outDir, 'phase8-qa-report.json'),
    JSON.stringify(report, null, 2)
  );
  console.log(`\nAll phase 8 screenshots & metrics saved to screenshots/phase8/`);
}

run().catch((e) => {
  console.error('Fatal error during capture:', e);
  process.exit(1);
});

