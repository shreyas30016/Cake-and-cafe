import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = 'a:\\EditoLabs\\7th-heaven-kankavli\\reference\\builds';
const artifactDir = 'C:\\Users\\shrey\\.gemini\\antigravity\\brain\\66a9bae5-9e71-4776-bbec-29a1192a5da2';
fs.mkdirSync(outDir, { recursive: true });

const viteBin = path.join('a:\\EditoLabs\\7th-heaven-kankavli', 'node_modules', 'vite', 'bin', 'vite.js');
const server = spawn(process.execPath, [viteBin, 'preview', '--port', '4173', '--strictPort'], {
  cwd: 'a:\\EditoLabs\\7th-heaven-kankavli',
  shell: false,
  stdio: 'pipe',
});

await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Preview server timeout')), 15000);
  server.stdout.on('data', (d) => {
    if (d.toString().includes('4173')) {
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

async function runSuite({ label, reducedMotion = false, captureShots = false }) {
  const browser = await chromium.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu-sandbox'],
  });

  try {
    for (const width of [360, 1280]) {
      const context = await browser.newContext({
        viewport: { width, height: 800 },
        deviceScaleFactor: 1,
        reducedMotion: reducedMotion ? 'reduce' : 'no-preference',
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (err) => errors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      await page.goto('http://localhost:4173/', { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(900);

      if (captureShots) {
        const heroPath = path.join(outDir, `v3-${width}px-hero.png`);
        await page.screenshot({ path: heroPath, fullPage: false });
        fs.copyFileSync(heroPath, path.join(artifactDir, `v3-${width}px-hero.png`));
      }

      const sectionMap = [
        { sel: '#menu', name: 'menu' },
        { sel: '#ambience', name: 'ambience' },
        { sel: '#builder', name: 'order-your-cake' },
        { sel: '#offers', name: 'offers' },
        { sel: '#find-us', name: 'find-us' },
        { sel: 'footer', name: 'footer' },
      ];

      for (const item of sectionMap) {
        await page.locator(item.sel).evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await page.waitForTimeout(650);
        if (captureShots) {
          const p = path.join(outDir, `v3-${width}px-${item.name}.png`);
          await page.screenshot({ path: p, fullPage: false });
          fs.copyFileSync(p, path.join(artifactDir, `v3-${width}px-${item.name}.png`));
        }
      }

      const metrics = await page.evaluate(() => {
        const actionBar = document.querySelector('nav[aria-label="Quick actions"]');
        const actionBarVisible = actionBar
          ? window.getComputedStyle(actionBar).display !== 'none'
          : false;
        const mapIframe = document.querySelector('#find-us iframe')?.getAttribute('src') ?? '';
        const kudalLink = document.querySelector('a[href*="7th_heaven_kudal"]')?.getAttribute('href') ?? '';
        const callLink = document.querySelector('a[href^="tel:"]')?.getAttribute('href') ?? '';
        const dirLink = document.querySelector('#find-us a[href*="google.com/maps"]')?.getAttribute('href') ?? '';
        const waLinks = document.querySelectorAll('a[href^="https://wa.me/919322941144"]').length;
        const uppercasePillCount = document.querySelectorAll('[data-uppercase-pill]').length;
        const emDashCount = (document.body.innerText.match(/—/g) || []).length;

        const bodyEls = Array.from(document.querySelectorAll('p, li'));
        const minBodyPx = bodyEls.reduce((min, el) => {
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || el.innerText.trim().length === 0) return min;
          const fs = parseFloat(style.fontSize);
          return fs < min ? fs : min;
        }, 999);

        const labelEls = Array.from(document.querySelectorAll('label, button, a, figcaption, span'));
        let minLabelPx = 999;
        for (const el of labelEls) {
          const style = window.getComputedStyle(el);
          if (style.display === 'none' || style.visibility === 'hidden' || el.closest('svg')) continue;
          const text = Array.from(el.childNodes)
            .filter((n) => n.nodeType === Node.TEXT_NODE)
            .map((n) => n.textContent?.trim() ?? '')
            .join('');
          if (!text) continue;
          const fs = parseFloat(style.fontSize);
          if (fs < minLabelPx) minLabelPx = fs;
        }

        return {
          overflowX: document.documentElement.scrollWidth > window.innerWidth,
          brokenImages: Array.from(document.images)
            .filter((img) => img.naturalWidth === 0)
            .map((img) => img.src),
          totalImages: document.images.length,
          canvasCount: document.querySelectorAll('canvas').length,
          demoImageCount: document.querySelectorAll('[data-demo-image]').length,
          actionBarVisible,
          mapIframeOk: mapIframe.includes('7th%20Heaven%20Cake%20Shop%20Kankavli'),
          kudalLinkOk: kudalLink.includes('instagram.com/7th_heaven_kudal'),
          callLinkOk: callLink.includes('9322941144'),
          dirLinkOk: dirLink.includes('7th+Heaven+Cake+Shop+Kankavli'),
          waLinks,
          uppercasePillCount,
          emDashCount,
          minBodyPx,
          minLabelPx,
        };
      });

      console.log(`${label} @ ${width}px:`, JSON.stringify({ ...metrics, errors }));
      await context.close();
    }
  } finally {
    await browser.close();
  }
}

try {
  await runSuite({ label: 'v3', captureShots: true });
  await runSuite({ label: 'v3-reduced', reducedMotion: true });
} catch (err) {
  console.error(err);
  process.exitCode = 1;
} finally {
  server.kill('SIGKILL');
}
