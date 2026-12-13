import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import path from 'node:path';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const viteBin = path.join('a:\\EditoLabs\\7th-heaven-kankavli', 'node_modules', 'vite', 'bin', 'vite.js');

const server = spawn(process.execPath, [viteBin, 'preview', '--port', '4174', '--strictPort'], {
  cwd: 'a:\\EditoLabs\\7th-heaven-kankavli',
  shell: false,
  stdio: 'pipe',
});

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Preview server timeout')), 15000);
  server.stdout.on('data', (d) => {
    if (d.toString().includes('4174')) {
      clearTimeout(timer);
      resolve();
    }
  });
  server.stderr.on('data', (d) => {
    if (d.toString().includes('EADDRINUSE')) {
      clearTimeout(timer);
      resolve();
    }
  });
});

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: [
    '--no-sandbox',
    '--disable-gpu-sandbox',
    '--use-gl=angle',
    '--use-angle=swiftshader-webgl',
    '--enable-webgl',
    '--ignore-gpu-blocklist',
  ],
});

try {
  for (const width of [1280, 360]) {
    const context = await browser.newContext({
      viewport: { width, height: 800 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });

    await page.goto('http://localhost:4174/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.mouse.move(width * 0.65, 340);
    await page.waitForTimeout(2200);

    const stats = await page.evaluate(async () => {
      const hardwareConcurrency = navigator.hardwareConcurrency ?? null;
      const deviceMemory = navigator.deviceMemory ?? null;
      const heroCanvasCount = document.querySelectorAll('#top canvas').length;

      let frames = 0;
      const start = performance.now();
      await new Promise((resolve) => {
        function tick(now) {
          frames += 1;
          if (now - start >= 2500) {
            resolve();
            return;
          }
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
      const elapsedSec = (performance.now() - start) / 1000;
      const fps = Math.round((frames / elapsedSec) * 10) / 10;
      return { hardwareConcurrency, deviceMemory, heroCanvasCount, frames, elapsedSec, fps };
    });

    console.log(`4x CPU Throttle @ ${width}px:`, JSON.stringify(stats));
    await context.close();
  }
} finally {
  await browser.close();
  server.kill('SIGKILL');
}
