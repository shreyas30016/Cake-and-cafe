import { chromium } from 'playwright-core';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const designRoot = 'a:\\EditoLabs\\7th-heaven-kankavli\\design\\stitch_7th_heaven_kankavli_web_experience';
const outDir = 'a:\\EditoLabs\\7th-heaven-kankavli\\reference';
fs.mkdirSync(outDir, { recursive: true });

const targets = [
  { name: 'desktop', file: path.join(designRoot, '7th_heaven_kankavli_desktop', 'code.html') },
  { name: 'mobile', file: path.join(designRoot, '7th_heaven_kankavli_mobile', 'code.html') },
  { name: 'menu_section', file: path.join(designRoot, '7th_heaven_kankavli_menu_section', 'code.html') },
];

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox', '--disable-gpu-sandbox'],
});

try {
  for (const t of targets) {
    for (const width of [360, 1280]) {
      const height = width === 360 ? 800 : 800;
      const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      const url = pathToFileURL(t.file).href;
      await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
      await page.waitForTimeout(1200);
      // Check loaded images
      const imgStatus = await page.evaluate(() =>
        Array.from(document.images).map((img) => ({
          alt: img.alt,
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          src: img.src.slice(0, 80),
        }))
      );
      await page.screenshot({ path: path.join(outDir, `${t.name}-${width}px-full.png`), fullPage: true });
      await page.screenshot({ path: path.join(outDir, `${t.name}-${width}px-fold.png`), fullPage: false });
      console.log(`${t.name} @ ${width}px:`, JSON.stringify(imgStatus));
      await context.close();
    }
  }
} finally {
  await browser.close();
}
