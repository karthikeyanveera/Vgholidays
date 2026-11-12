import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9223; // Use fresh port 9223
const USER_DATA = path.join(process.env.TEMP, 'chrome-cdp-qa-all-' + Date.now());

const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812, isMobile: true, hasTouch: true, reducedMotion: false },
  { name: 'mobile-390', width: 390, height: 844, isMobile: true, hasTouch: true, reducedMotion: false },
  { name: 'tablet-768', width: 768, height: 1024, isMobile: false, hasTouch: true, reducedMotion: false },
  { name: 'desktop-1440', width: 1440, height: 900, isMobile: false, hasTouch: false, reducedMotion: false },
  { name: 'desktop-reduced-motion', width: 1440, height: 900, isMobile: false, hasTouch: false, reducedMotion: true },
];

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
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
      }, 15000);

      this.callbacks.set(id, {
        resolve: (val) => { clearTimeout(timeout); resolve(val); },
        reject: (err) => { clearTimeout(timeout); reject(err); }
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws) {
      try { this.ws.close(); } catch (e) {}
    }
  }
}

async function run() {
  const outDir = path.resolve('screenshots/packages');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  console.log(`Starting headless Chrome on port ${PORT}...`);
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${USER_DATA}`,
    'about:blank'
  ], { stdio: 'ignore' });

  // Wait for debugger port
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

  for (const vp of VIEWPORTS) {
    console.log(`\n=== Processing Viewport: ${vp.name} (${vp.width}x${vp.height}) ===`);

    await client.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.isMobile,
    });

    if (vp.reducedMotion) {
      await client.send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'reduce' }]
      });
    } else {
      await client.send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }]
      });
    }

    await client.send('Page.navigate', { url: 'http://localhost:3000/packages' });
    await sleep(2500);

    // Scroll to bottom to trigger lazy loading, then back to top
    await client.send('Runtime.evaluate', {
      expression: `
        new Promise(resolve => {
          window.scrollTo(0, document.body.scrollHeight / 2);
          setTimeout(() => {
            window.scrollTo(0, document.body.scrollHeight);
            setTimeout(() => {
              window.scrollTo(0, 0);
              setTimeout(resolve, 800);
            }, 800);
          }, 800);
        })
      `,
      awaitPromise: true
    });

    // Check page metrics
    const checkRes = await client.send('Runtime.evaluate', {
      expression: `
        (() => {
          const docEl = document.documentElement;
          const body = document.body;
          const scrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
          const innerWidth = window.innerWidth;
          const hasHorizontalOverflow = scrollWidth > (innerWidth + 2);

          const images = Array.from(document.querySelectorAll('img')).map(img => ({
            src: img.src,
            alt: img.alt,
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            broken: img.complete && img.naturalWidth === 0
          }));

          const brokenImages = images.filter(i => i.broken);
          const hasIncredibleIndia = /incredible india/i.test(document.body.innerText);

          const sampleTags = Array.from(document.querySelectorAll('*')).filter(el => 
            el.children.length === 0 && /sample/i.test(el.textContent || '')
          ).length;

          return {
            innerWidth,
            scrollWidth,
            hasHorizontalOverflow,
            totalImages: images.length,
            brokenCount: brokenImages.length,
            brokenSrcs: brokenImages.map(b => b.src),
            hasIncredibleIndia,
            sampleTags
          };
        })()
      `,
      returnByValue: true
    });

    const metrics = checkRes.result.value;

    // Screenshot
    const shot = await client.send('Page.captureScreenshot', {
      format: 'png',
      clip: {
        x: 0,
        y: 0,
        width: vp.width,
        height: vp.height,
        scale: 1
      }
    });

    const shotFile = path.join(outDir, `${vp.name}.png`);
    fs.writeFileSync(shotFile, Buffer.from(shot.data, 'base64'));
    const sizeKb = Math.round(fs.statSync(shotFile).size / 1024);

    console.log(`Screenshot saved: ${vp.name}.png (${sizeKb} KB)`);
    console.log(`  Scroll width: ${metrics.scrollWidth}px vs Window width: ${metrics.innerWidth}px`);
    console.log(`  Horizontal overflow: ${metrics.hasHorizontalOverflow ? 'FAIL' : 'PASS (Clean)'}`);
    console.log(`  Broken images: ${metrics.brokenCount} of ${metrics.totalImages}`);
    console.log(`  Incredible India in text: ${metrics.hasIncredibleIndia ? 'YES (FAIL)' : 'NO (Clean)'}`);
    console.log(`  Sample tags count: ${metrics.sampleTags}`);

    report.push({
      name: vp.name,
      width: vp.width,
      height: vp.height,
      sizeKb,
      ...metrics
    });
  }

  client.close();
  chromeProcess.kill();

  fs.writeFileSync(path.join(outDir, 'qa-report.json'), JSON.stringify(report, null, 2));
  console.log('\nAll 5 viewport screenshots and metrics successfully recorded!');
}

run().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});

