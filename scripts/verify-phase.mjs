import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';

const phase = process.argv[2] || 'phase6';
const disableWebGL = process.argv.includes('--no-webgl');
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

const chromeArgs = ['--no-sandbox', '--disable-gpu-sandbox'];
if (disableWebGL) {
  chromeArgs.push('--disable-webgl', '--disable-webgl2', '--disable-3d-apis');
} else {
  chromeArgs.push('--use-gl=angle', '--use-angle=swiftshader-webgl', '--enable-webgl', '--ignore-gpu-blocklist');
}

const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: chromeArgs,
});

try {
  for (const width of [360, 1280]) {
    const context = await browser.newContext({ viewport: { width, height: 800 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('http://localhost:4173/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(1400);

    // Ambience section
    await page.locator('#ambience').scrollIntoViewIfNeeded();
    await page.waitForTimeout(700);
    const ambPath = path.join(outDir, `${phase}-${width}px-ambience.png`);
    await page.screenshot({ path: ambPath, fullPage: false });
    fs.copyFileSync(ambPath, path.join(artifactDir, `${phase}-${width}px-ambience.png`));

    // Custom Cake Builder section
    await page.locator('#builder').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1400);

    // Interact with Builder choices: Chocolate, 2 kg, Heart, message
    await page.getByRole('radio', { name: 'Chocolate', exact: true }).click();
    await page.getByRole('radio', { name: '2 kg', exact: true }).click();
    await page.getByRole('radio', { name: 'Heart', exact: true }).click();
    await page.locator('#cake-message-input').fill('Happy Anniversary!');
    await page.waitForTimeout(600);

    const builderHref = await page
      .locator('#builder a[href^="https://wa.me/"]')
      .getAttribute('href');

    const bldPath = path.join(outDir, `${phase}-${width}px-builder.png`);
    await page.screenshot({ path: bldPath, fullPage: false });
    fs.copyFileSync(bldPath, path.join(artifactDir, `${phase}-${width}px-builder.png`));

    const fullPath = path.join(outDir, `${phase}-${width}px-full.png`);
    await page.screenshot({ path: fullPath, fullPage: true });

    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
      brokenImages: Array.from(document.images)
        .filter((img) => img.naturalWidth === 0)
        .map((img) => img.src),
      totalImages: document.images.length,
      canvasCount: document.querySelectorAll('canvas').length,
      demoImageCount: document.querySelectorAll('[data-demo-image]').length,
    }));

    console.log(
      `${phase} @ ${width}px:`,
      JSON.stringify({ ...metrics, builderHref, errors })
    );
    await context.close();
  }
} catch (err) {
  console.error('Verify error:', err);
  process.exitCode = 1;
} finally {
  await browser.close();
  server.kill('SIGKILL');
}
