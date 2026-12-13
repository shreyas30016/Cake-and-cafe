import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const IMAGES_TS = path.join(process.cwd(), 'src', 'data', 'images.ts');
const PUBLIC_DIR = path.join(process.cwd(), 'public');
const MAX_BYTES = 200 * 1024;

const content = fs.readFileSync(IMAGES_TS, 'utf8');

// Parse each entry block in DEMO_IMAGES
const entryRegex =
  /(\w+):\s*\{[\s\S]*?src:\s*'([^']+)'[\s\S]*?width:\s*(\d+)[\s\S]*?height:\s*(\d+)([\s\S]*?)\}/g;

const entries = [];
let match;
while ((match = entryRegex.exec(content)) !== null) {
  const [, id, src, widthStr, heightStr, tail] = match;
  entries.push({
    id,
    src,
    expectedWidth: Number(widthStr),
    expectedHeight: Number(heightStr),
    pendingFallback: /pendingFallback:\s*true/.test(tail),
  });
}

if (entries.length === 0) {
  console.error('No DEMO_IMAGES entries found in src/data/images.ts');
  process.exit(1);
}

console.log(`Checking ${entries.length} image(s) from src/data/images.ts...\n`);

let passed = 0;
let pendingCount = 0;
let failed = 0;

for (const entry of entries) {
  const rel = entry.src.replace(/^\/+/, '');
  const fullPath = path.join(PUBLIC_DIR, rel);

  if (entry.pendingFallback && !fs.existsSync(fullPath)) {
    pendingCount++;
    console.log(`FALLBACK [${entry.id}] ${entry.src} — pending generation (branded gradient fallback active, no 404)`);
    continue;
  }

  if (!fs.existsSync(fullPath)) {
    failed++;
    console.error(`FAIL [${entry.id}] Missing file: ${fullPath}`);
    continue;
  }

  const stat = fs.statSync(fullPath);
  const meta = await sharp(fullPath).metadata();
  const issues = [];

  if (meta.width !== entry.expectedWidth || meta.height !== entry.expectedHeight) {
    issues.push(`expected ${entry.expectedWidth}x${entry.expectedHeight}, got ${meta.width}x${meta.height}`);
  }
  if (stat.size >= MAX_BYTES) {
    issues.push(`size ${(stat.size / 1024).toFixed(1)} KB exceeds 200 KB limit`);
  }

  if (issues.length > 0) {
    failed++;
    console.error(`FAIL [${entry.id}] ${entry.src} — ${issues.join('; ')}`);
  } else {
    passed++;
    console.log(
      `PASS [${entry.id}] ${entry.src} — ${meta.width}x${meta.height}, ${(stat.size / 1024).toFixed(1)} KB`
    );
  }
}

console.log(`\nSummary: ${passed} passed, ${pendingCount} pending fallback, ${failed} failed (out of ${entries.length}).`);
if (failed > 0) process.exit(1);
