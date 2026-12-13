import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const IMAGES_TS = path.join(process.cwd(), 'src', 'data', 'images.ts');
const PUBLIC_DIR = path.join(process.cwd(), 'public');
const MAX_BYTES = 150 * 1024;

const content = fs.readFileSync(IMAGES_TS, 'utf8');

const entryRegex =
  /(\w+):\s*\{[\s\S]*?src:\s*'([^']+)'[\s\S]*?mobileSrc:\s*'([^']+)'[\s\S]*?width:\s*(\d+)[\s\S]*?height:\s*(\d+)[\s\S]*?mobileWidth:\s*(\d+)[\s\S]*?mobileHeight:\s*(\d+)[\s\S]*?\}/g;

const entries = [];
let match;
while ((match = entryRegex.exec(content)) !== null) {
  const [, id, src, mobileSrc, w, h, mw, mh] = match;
  entries.push({
    id,
    src,
    mobileSrc,
    expectedWidth: Number(w),
    expectedHeight: Number(h),
    expectedMobileWidth: Number(mw),
    expectedMobileHeight: Number(mh),
  });
}

if (entries.length === 0) {
  console.error('No DEMO_IMAGES entries parsed from src/data/images.ts');
  process.exit(1);
}

console.log(`Checking ${entries.length} responsive image pair(s) + logo...\n`);

let passed = 0;
let failed = 0;

for (const entry of entries) {
  for (const variant of [
    { label: 'desktop', rel: entry.src, w: entry.expectedWidth, h: entry.expectedHeight },
    { label: 'mobile', rel: entry.mobileSrc, w: entry.expectedMobileWidth, h: entry.expectedMobileHeight },
  ]) {
    const fullPath = path.join(PUBLIC_DIR, variant.rel.replace(/^\/+/, ''));
    if (!fs.existsSync(fullPath)) {
      failed++;
      console.error(`FAIL [${entry.id}:${variant.label}] Missing file: ${fullPath}`);
      continue;
    }
    const stat = fs.statSync(fullPath);
    const meta = await sharp(fullPath).metadata();
    const issues = [];
    if (meta.width !== variant.w || meta.height !== variant.h) {
      issues.push(`expected ${variant.w}x${variant.h}, got ${meta.width}x${meta.height}`);
    }
    if (stat.size >= MAX_BYTES) {
      issues.push(`size ${(stat.size / 1024).toFixed(1)} KB exceeds 150 KB limit`);
    }
    if (issues.length > 0) {
      failed++;
      console.error(`FAIL [${entry.id}:${variant.label}] ${variant.rel} — ${issues.join('; ')}`);
    } else {
      passed++;
      console.log(`PASS [${entry.id}:${variant.label}] ${variant.rel} — ${meta.width}x${meta.height}, ${(stat.size / 1024).toFixed(1)} KB`);
    }
  }
}

const logoPath = path.join(PUBLIC_DIR, 'assets', 'logo.png');
if (!fs.existsSync(logoPath)) {
  failed++;
  console.error('FAIL [logo] Missing /assets/logo.png');
} else {
  const logoStat = fs.statSync(logoPath);
  const logoMeta = await sharp(logoPath).metadata();
  passed++;
  console.log(`PASS [logo] /assets/logo.png — ${logoMeta.width}x${logoMeta.height}, ${(logoStat.size / 1024).toFixed(1)} KB`);
}

console.log(`\nSummary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
