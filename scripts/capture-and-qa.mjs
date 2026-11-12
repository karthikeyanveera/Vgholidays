import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9222;
const USER_DATA = path.join(process.env.TEMP, 'chrome-cdp-qa-' + Date.now());

const VIEWPORTS = [
  { name: 'mobile-375', width: 375, height: 812, isMobile: true, hasTouch: true, reducedMotion: false },
  { name: 'mobile-390', width: 390, height: 844, isMobile: true, hasTouch: true, reducedMotion: false },
  { name: 'tablet-768', width: 768, height: 1024, isMobile: false, hasTouch: true, reducedMotion: false },
  { name: 'desktop-1440', width: 1440, height: 900, isMobile: false, hasTouch: false, reducedMotion: false },
  { name: 'desktop-reduced-motion', width: 1440, height: 900, isMobile: false, hasTouch: false, reducedMotion: true },
];

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
    this.eventHandlers = new Map();
  }

  async connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.onopen = () => resolve();
      this.ws.onerror = (err) => reject(err);
      this.ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id && this.callbacks.has(msg.id)) {
          const { resolve, reject } = this.callbacks.get(msg.id);
          this.callbacks.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        } else if (msg.method) {
          const handlers = this.eventHandlers.get(msg.method) || [];
          for (const h of handlers) h(msg.params);
        }
      };
    });
  }

  on(event, handler) {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, []);
    }
    this.eventHandlers.get(event).push(handler);
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws) {
      this.ws.close();
    }
  }
}

async function run() {
  console.log('--- VG HOLIDAYS AUTOMATED QA & PLAYWRIGHT/CDP SCREENSHOTS ---');
  
  // Ensure output dir
  const outDir = path.resolve('screenshots/packages');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // 1. Launch Chrome
  console.log('Launching headless Chrome with debugging port ' + PORT + '...');
  const chromeProcess = spawn(CHROME_PATH, [
    `--remote-debugging-port=${PORT}`,
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${USER_DATA}`,
    'about:blank'
  ], { stdio: 'ignore' });

  // Wait for Chrome to be ready
  let wsUrl = null;
  for (let i = 0; i < 30; i++) {
    await sleep(500);
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      if (res.ok) {
        const data = await res.json();
        if (data.length > 0 && data[0].webSocketDebuggerUrl) {
          wsUrl = data[0].webSocketDebuggerUrl;
          break;
        }
      }
    } catch (e) {
      // Chrome starting up
    }
  }

  if (!wsUrl) {
    console.error('Failed to connect to Chrome debugging endpoint');
    chromeProcess.kill();
    process.exit(1);
  }

  console.log('Connected to Chrome endpoint:', wsUrl);
  const client = new CDPClient(wsUrl);
  await client.connect();

  await client.send('Page.enable');
  await client.send('Runtime.enable');
  await client.send('Log.enable');
  await client.send('Network.enable');

  const consoleErrors = [];
  const networkErrors = [];

  client.on('Runtime.consoleAPICalled', (params) => {
    if (params.type === 'error') {
      const text = params.args.map(a => a.value || a.description || '').join(' ');
      consoleErrors.push(text);
    }
  });

  client.on('Log.entryAdded', (params) => {
    if (params.entry.level === 'error') {
      consoleErrors.push(params.entry.text);
    }
  });

  client.on('Network.responseReceived', (params) => {
    if (params.response.status >= 400) {
      networkErrors.push(`${params.response.status} ${params.response.url}`);
    }
  });

  const results = [];

  for (const vp of VIEWPORTS) {
    console.log(`\nTesting Viewport: ${vp.name} (${vp.width}x${vp.height})...`);

    // Override viewport
    await client.send('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.isMobile,
    });

    if (vp.hasTouch) {
      await client.send('Emulation.setTouchEmulationEnabled', {
        enabled: true,
        maxTouchPoints: 1,
      });
    } else {
      await client.send('Emulation.setTouchEmulationEnabled', {
        enabled: false,
      });
    }

    if (vp.reducedMotion) {
      await client.send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
      });
    } else {
      await client.send('Emulation.setEmulatedMedia', {
        features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
      });
    }

    // Navigate to /packages
    await client.send('Page.navigate', { url: 'http://localhost:3000/packages' });

    // Wait 3 seconds for client hydration and images to load
    await sleep(3000);

    // Evaluate in page
    const evalRes = await client.send('Runtime.evaluate', {
      expression: `
        (() => {
          const docEl = document.documentElement;
          const body = document.body;
          const scrollWidth = Math.max(docEl.scrollWidth, body.scrollWidth);
          const innerWidth = window.innerWidth;
          const hasHorizontalOverflow = scrollWidth > innerWidth + 1; // 1px allowance for rounding

          // Check broken images
          const images = Array.from(document.querySelectorAll('img')).map(img => ({
            src: img.src,
            alt: img.alt,
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            naturalHeight: img.naturalHeight,
            broken: !img.complete || img.naturalWidth === 0
          }));

          const brokenImages = images.filter(i => i.broken);

          // Check Sample tags presence
          const sampleTags = Array.from(document.querySelectorAll('*')).filter(el => 
            el.children.length === 0 && /sample/i.test(el.textContent || '')
          ).length;

          // Check "Incredible India" absence
          const hasIncredibleIndia = /incredible india/i.test(document.body.innerText);

          // Check Navbar styles
          const nav = document.querySelector('nav');
          const navBg = nav ? window.getComputedStyle(nav).backgroundColor : null;

          return {
            title: document.title,
            innerWidth,
            scrollWidth,
            hasHorizontalOverflow,
            totalImages: images.length,
            brokenImagesCount: brokenImages.length,
            brokenImages: brokenImages.map(b => b.src),
            sampleTagsFound: sampleTags,
            hasIncredibleIndia,
            navBg
          };
        })()
      `,
      returnByValue: true
    });

    const pageData = evalRes.result?.value || {};

    // Capture screenshot
    const screenshotRes = await client.send('Page.captureScreenshot', {
      format: 'png',
      clip: {
        x: 0,
        y: 0,
        width: vp.width,
        height: vp.height,
        scale: 1
      }
    });

    const screenshotPath = path.join(outDir, `${vp.name}.png`);
    fs.writeFileSync(screenshotPath, Buffer.from(screenshotRes.data, 'base64'));
    const fileSize = fs.statSync(screenshotPath).size;

    console.log(`  -> Screenshot saved: ${screenshotPath} (${Math.round(fileSize / 1024)} KB)`);
    console.log(`  -> Viewport width: ${vp.width}px, Scroll width: ${pageData.scrollWidth}px`);
    console.log(`  -> Horizontal overflow: ${pageData.hasHorizontalOverflow ? 'FAIL (OVERFLOW)' : 'PASS (NO OVERFLOW)'}`);
    console.log(`  -> Total images checked: ${pageData.totalImages}, Broken: ${pageData.brokenImagesCount}`);
    console.log(`  -> Sample tags found: ${pageData.sampleTagsFound}`);
    console.log(`  -> "Incredible India" detected: ${pageData.hasIncredibleIndia ? 'YES (FAIL)' : 'NO (CLEAN)'}`);

    results.push({
      viewport: vp.name,
      width: vp.width,
      screenshot: screenshotPath,
      fileSize,
      hasHorizontalOverflow: pageData.hasHorizontalOverflow,
      totalImages: pageData.totalImages,
      brokenImagesCount: pageData.brokenImagesCount,
      brokenImages: pageData.brokenImages,
      sampleTagsFound: pageData.sampleTagsFound,
      hasIncredibleIndia: pageData.hasIncredibleIndia
    });
  }

  // Summary
  console.log('\n================ QA VERIFICATION SUMMARY ================');
  console.log(`Console Errors Recorded: ${consoleErrors.length}`);
  if (consoleErrors.length > 0) {
    consoleErrors.forEach(e => console.log('  [Console Error]:', e));
  } else {
    console.log('  -> PASS: Zero console errors.');
  }

  console.log(`Network 4xx/5xx Errors: ${networkErrors.length}`);
  if (networkErrors.length > 0) {
    networkErrors.forEach(e => console.log('  [Network Error]:', e));
  } else {
    console.log('  -> PASS: Zero network errors.');
  }

  for (const r of results) {
    console.log(`Viewport ${r.viewport}: Overflow=${r.hasHorizontalOverflow ? 'FAIL' : 'PASS'}, BrokenImgs=${r.brokenImagesCount}, Screenshot=${Math.round(r.fileSize/1024)}KB`);
  }

  client.close();
  chromeProcess.kill();

  fs.writeFileSync(path.join(outDir, 'qa-summary.json'), JSON.stringify({
    timestamp: new Date().toISOString(),
    results,
    consoleErrors,
    networkErrors
  }, null, 2));

  console.log('QA Summary written to screenshots/packages/qa-summary.json');
}

run().catch(err => {
  console.error('QA Runner error:', err);
  process.exit(1);
});

