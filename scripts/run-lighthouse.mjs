import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const viteBin = path.join(process.cwd(), 'node_modules', 'vite', 'bin', 'vite.js');
const server = spawn(process.execPath, [viteBin, 'preview', '--port', '4173', '--strictPort'], {
  cwd: process.cwd(),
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

const outJson = path.join(process.cwd(), 'reference', 'lighthouse-mobile.json');
try {
  const cmdLine = [
    'npx --yes lighthouse http://localhost:4173/',
    '--output=json',
    `--output-path="${outJson}"`,
    '--chrome-path="C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"',
    '--chrome-flags="--headless=new --no-sandbox --use-gl=angle --use-angle=swiftshader-webgl --enable-webgl --ignore-gpu-blocklist"',
    '--only-categories=performance,accessibility,best-practices,seo',
    '--quiet',
  ].join(' ');
  const res = spawnSync(cmdLine, { shell: true, encoding: 'utf8', timeout: 120000 });
  if (res.status !== 0) {
    console.error('Lighthouse stderr:', res.stderr);
    process.exitCode = 1;
  } else {
    const report = JSON.parse(fs.readFileSync(outJson, 'utf8'));
    const cats = report.categories;
    console.log('Lighthouse Mobile Scores:', {
      performance: Math.round((cats.performance?.score ?? 0) * 100),
      accessibility: Math.round((cats.accessibility?.score ?? 0) * 100),
      bestPractices: Math.round((cats['best-practices']?.score ?? 0) * 100),
      seo: Math.round((cats.seo?.score ?? 0) * 100),
    });
    const audits = report.audits;
    console.log('Core Web Vitals:', {
      fcp: audits['first-contentful-paint']?.displayValue,
      lcp: audits['largest-contentful-paint']?.displayValue,
      cls: audits['cumulative-layout-shift']?.displayValue,
      tbt: audits['total-blocking-time']?.displayValue,
    });
    const failedA11ySeo = Object.values(audits)
      .filter((a) => a.score !== null && a.score < 1 && ['color-contrast', 'image-alt', 'label', 'link-name', 'button-name', 'meta-description', 'document-title', 'robots-txt', 'heading-order', 'html-has-lang'].includes(a.id))
      .map((a) => ({ id: a.id, score: a.score, title: a.title }));
    if (failedA11ySeo.length) {
      console.log('A11y/SEO issues:', failedA11ySeo);
    }
  }
} finally {
  server.kill('SIGKILL');
}
