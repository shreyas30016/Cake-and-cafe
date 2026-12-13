import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const srcDir = 'a:\\EditoLabs\\7th-heaven-kankavli\\scratch\\user-demo-v2';
const outDir = 'a:\\EditoLabs\\7th-heaven-kankavli\\public\\assets\\demo';
fs.mkdirSync(outDir, { recursive: true });

const mapping = [
  { src: '01-hero-cake.png', out: 'hero-cake.png', type: 'cutout-png', width: 800, height: 800 },
  { src: '02-red-velvet.png', out: 'red-velvet.webp', type: 'webp', width: 800, height: 800 },
  { src: '03-burger-fries.png', out: 'burger-fries.webp', type: 'webp', width: 800, height: 800 },
  { src: '04-peach-iced-tea.png', out: 'peach-iced-tea.webp', type: 'webp', width: 800, height: 800 },
  { src: '05-iced-americano.png', out: 'iced-americano.webp', type: 'webp', width: 800, height: 800 },
  { src: '06-cheesecake.png', out: 'cheesecake.webp', type: 'webp', width: 800, height: 800 },
  { src: '07-chocolate-shake.png', out: 'chocolate-shake.webp', type: 'webp', width: 800, height: 800 },
  { src: '08-custom-vehicle-cake.png', out: 'custom-vehicle-cake.webp', type: 'webp', width: 800, height: 800 },
  { src: '09-ambience-brick-wall.png', out: 'ambience-brick-wall.webp', type: 'webp', width: 1600, height: 900 },
  { src: '10-ambience-edison-bulbs.png', out: 'ambience-edison-bulbs.webp', type: 'webp', width: 1600, height: 900 },
  { src: '11-ambience-pastry-counter.png', out: 'ambience-pastry-counter.webp', type: 'webp', width: 1600, height: 900 },
];

async function makeHeroCutout(srcPath, destPath, size) {
  const { data, info } = await sharp(srcPath)
    .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const visited = new Uint8Array(w * h);
  const bgMask = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const isBg = (idx) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return minC > 243 && maxC - minC < 10;
  };

  const pushIfBg = (x, y) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isBg(idx)) {
      bgMask[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfBg(x, 0);
    pushIfBg(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    pushIfBg(0, y);
    pushIfBg(w - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    pushIfBg(x + 1, y);
    pushIfBg(x - 1, y);
    pushIfBg(x, y + 1);
    pushIfBg(x, y - 1);
  }

  // Keep interior cake silhouette opaque across rows
  for (let y = 0; y < h; y++) {
    let left = -1;
    let right = -1;
    for (let x = 0; x < w; x++) {
      if (!bgMask[y * w + x]) {
        if (left === -1) left = x;
        right = x;
      }
    }
    if (left !== -1 && right - left > 40) {
      for (let x = left + 2; x <= right - 2; x++) {
        bgMask[y * w + x] = 0;
      }
    }
  }

  for (let i = 0; i < w * h; i++) {
    if (bgMask[i]) {
      data[i * 4 + 3] = 0;
    } else {
      const x = i % w;
      const y = (i - x) / w;
      let bgNeighbors = 0;
      if (x > 0 && bgMask[i - 1]) bgNeighbors++;
      if (x < w - 1 && bgMask[i + 1]) bgNeighbors++;
      if (y > 0 && bgMask[i - w]) bgNeighbors++;
      if (y < h - 1 && bgMask[i + w]) bgNeighbors++;
      if (bgNeighbors > 0) {
        const p = i * 4;
        const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
        if (lum > 215) {
          data[p + 3] = Math.max(0, Math.round(255 * (1 - bgNeighbors * 0.22)));
        }
      }
    }
  }

  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .png({ compressionLevel: 9, palette: true, quality: 85 })
    .toFile(destPath);
}

async function encodeUnder200KB(srcPath, destPath, width, height) {
  let quality = 82;
  while (quality >= 48) {
    await sharp(srcPath)
      .resize(width, height, { fit: 'cover', position: 'centre' })
      .webp({ quality, effort: 5 })
      .toFile(destPath);
    const stat = fs.statSync(destPath);
    if (stat.size <= 195 * 1024) return stat.size;
    quality -= 6;
  }
  return fs.statSync(destPath).size;
}

for (const item of mapping) {
  const srcPath = path.join(srcDir, item.src);
  const destPath = path.join(outDir, item.out);
  const bytes =
    item.type === 'cutout-png'
      ? (await makeHeroCutout(srcPath, destPath, item.width), fs.statSync(destPath).size)
      : await encodeUnder200KB(srcPath, destPath, item.width, item.height);
  console.log(`${item.out}: ${item.width}x${item.height}, ${(bytes / 1024).toFixed(1)} KB`);
}
