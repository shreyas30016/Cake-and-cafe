import { chromium } from 'playwright-core';
import path from 'node:path';
import fs from 'node:fs';

const label = process.argv[2] || 'before';
const targetUrl = process.argv[3] || 'http://localhost:5173/';
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = 'a:\\EditoLabs\\7th-heaven-kankavli\\reference\\builds';
const artifactDir = 'C:\\Users\\shrey\\.gemini\\antigravity\\brain\\66a9bae5-9e71-4776-bbec-29a1192a5da2';
fs.mkdirSync(outDir, { recursive: true });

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
  for (const width of [360, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 800 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 30000 });
    await page.mouse.move(width * 0.5, 300);
    await page.waitForTimeout(1800);

    const heroOut = path.join(outDir, `${label}-${width}px-hero.png`);
    await page.screenshot({ path: heroOut, fullPage: false });
    fs.copyFileSync(heroOut, path.join(artifactDir, `${label}-${width}px-hero.png`));

    await page.locator('#builder').evaluate((el) => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await page.waitForTimeout(1600);

    const builderOut = path.join(outDir, `${label}-${width}px-builder.png`);
    await page.screenshot({ path: builderOut, fullPage: false });
    fs.copyFileSync(builderOut, path.join(artifactDir, `${label}-${width}px-builder.png`));

    await context.close();
  }
  console.log(`Captured ${label} screenshots.`);
} finally {
  await browser.close();
}
