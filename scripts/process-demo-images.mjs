import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const artifactDir = 'C:\\Users\\shrey\\.gemini\\antigravity\\brain\\66a9bae5-9e71-4776-bbec-29a1192a5da2';
const outDir = 'a:\\EditoLabs\\7th-heaven-kankavli\\public\\assets\\demo';
const refOutDir = 'a:\\EditoLabs\\7th-heaven-kankavli\\reference';
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(refOutDir, { recursive: true });

const items = [
  {
    id: '01',
    src: '01_hero_cake_1797165470827.jpg',
    out: 'hero-cake.png',
    type: 'cutout-png',
    width: 800,
    height: 800,
    label: '01. Hero Cake Cutout (PNG)',
    ref: 'Ref: cake-princess-butterfly + cake-red-velvet',
  },
  {
    id: '02',
    src: '02_red_velvet_1797165468593.jpg',
    out: 'red-velvet.webp',
    type: 'square-webp',
    width: 800,
    height: 800,
    label: '02. Red Velvet Slice',
    ref: 'Ref: cake-red-velvet',
  },
  {
    id: '03',
    src: '03_burger_fries_1797165469305.jpg',
    out: 'burger-fries.webp',
    type: 'square-webp',
    width: 800,
    height: 800,
    label: '03. Burger & Fries',
    ref: 'Ref: food-burger-peach-tea',
  },
  {
    id: '04',
    src: '04_peach_iced_tea_1797165477365.jpg',
    out: 'peach-iced-tea.webp',
    type: 'square-webp',
    width: 800,
    height: 800,
    label: '04. Peach Iced Tea',
    ref: 'Ref: food-burger-peach-tea',
  },
  {
    id: '05',
    src: '05_iced_americano_1797165472337.jpg',
    out: 'iced-americano.webp',
    type: 'square-webp',
    width: 800,
    height: 800,
    label: '05. Iced Americano',
    ref: 'Ref: drink-iced-americano',
  },
  {
    id: '06',
    src: '06_cheesecake_1797165488505.jpg',
    out: 'cheesecake.webp',
    type: 'square-webp',
    width: 800,
    height: 800,
    label: '06. Cheesecake Slice',
    ref: 'Ref: pastry-cheesecake',
  },
  {
    id: '07',
    src: '07_chocolate_shake_1797165552553.jpg',
    out: 'chocolate-shake.webp',
    type: 'square-webp',
    width: 800,
    height: 800,
    label: '07. Thick Chocolate Shake',
    ref: 'Ref: food-burger-peach-tea + choc-shake',
  },
  {
    id: '08',
    src: '08_custom_vehicle_cake_1797165533425.jpg',
    out: 'custom-vehicle-cake.webp',
    type: 'square-webp',
    width: 800,
    height: 800,
    label: '08. Custom Vehicle Cake',
    ref: 'Ref: cake-thar-jeep (no THAR text)',
  },
  {
    id: '09',
    src: '09_ambience_brick_wall_v2_1797165524196.jpg',
    out: 'ambience-brick-wall.webp',
    type: 'wide-webp',
    width: 1600,
    height: 900,
    label: '09. Brick Wall + Balloons',
    ref: 'Ref: interior-brick-wall',
  },
  {
    id: '10',
    src: '10_ambience_edison_bulbs_warm_1797165511807.jpg',
    out: 'ambience-edison-bulbs.webp',
    type: 'wide-webp',
    width: 1600,
    height: 900,
    label: '10. Edison Bulbs + Ivy',
    ref: 'Ref: interior-bulbs-ceiling',
  },
  {
    id: '11',
    src: '11_ambience_pastry_counter_1797165492114.jpg',
    out: 'ambience-pastry-counter.webp',
    type: 'wide-webp',
    width: 1600,
    height: 900,
    label: '11. Pastry Counter + Chairs',
    ref: 'Ref: interior-story-1 + interior-story-2',
  },
];

// Flood-fill white background removal for hero cake PNG so inner white frosting stays opaque
async function makeTransparentCutout(srcPath, destPath, size) {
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

  const isNearWhite = (idx) => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return minC > 246 && maxC - minC < 8;
  };

  const pushIfBg = (x, y) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const idx = y * w + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (isNearWhite(idx)) {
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

  // Guarantee zero interior holes inside cake silhouette via per-row left/right opaque bounds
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
      // Soften 1px fringe next to background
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
        if (lum > 210) {
          data[p + 3] = Math.max(0, Math.round(255 * (1 - bgNeighbors * 0.2)));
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
  while (quality >= 50) {
    await sharp(srcPath)
      .resize(width, height, { fit: 'cover', position: 'centre' })
      .webp({ quality, effort: 5 })
      .toFile(destPath);
    const stat = fs.statSync(destPath);
    if (stat.size <= 195 * 1024) {
      return stat.size;
    }
    quality -= 6;
  }
  return fs.statSync(destPath).size;
}

const processed = [];

for (const item of items) {
  const srcPath = path.join(artifactDir, item.src);
  const destPath = path.join(outDir, item.out);
  let sizeBytes = 0;
  if (item.type === 'cutout-png') {
    await makeTransparentCutout(srcPath, destPath, item.width);
    sizeBytes = fs.statSync(destPath).size;
  } else {
    sizeBytes = await encodeUnder200KB(srcPath, destPath, item.width, item.height);
  }
  const kb = (sizeBytes / 1024).toFixed(1);
  console.log(`${item.out}: ${item.width}x${item.height}, ${kb} KB`);
  processed.push({ ...item, destPath, kb });
}

// Build Contact Sheet (4 columns x 3 rows)
const cols = 4;
const cellW = 360;
const cellH = 310;
const pad = 20;
const headerH = 84;
const sheetW = cols * cellW + (cols + 1) * pad;
const rows = Math.ceil(processed.length / cols);
const sheetH = headerH + rows * cellH + (rows + 1) * pad;

const composites = [];

// Title SVG
const titleSvg = `<svg width="${sheetW}" height="${headerH}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${sheetW}" height="${headerH}" fill="#1E1512"/>
  <text x="24" y="38" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="24" font-weight="bold">7TH HEAVEN CAFE, KANKAVLI — DEMO IMAGES CONTACT SHEET</text>
  <text x="24" y="64" fill="#FF5A00" font-family="Arial, sans-serif" font-size="14" font-weight="bold">All 11 AI-generated demo placeholders (data-demo-image) labeled with reference source &amp; export size</text>
</svg>`;
composites.push({ input: Buffer.from(titleSvg), top: 0, left: 0 });

for (let i = 0; i < processed.length; i++) {
  const item = processed[i];
  const col = i % cols;
  const row = Math.floor(i / cols);
  const x = pad + col * (cellW + pad);
  const y = headerH + pad + row * (cellH + pad);

  const imgBoxH = 220;
  const thumbBuf = await sharp(item.destPath)
    .resize(cellW - 16, imgBoxH - 12, {
      fit: 'contain',
      background: item.type === 'cutout-png' ? { r: 30, g: 21, b: 18, alpha: 1 } : { r: 42, g: 30, b: 26, alpha: 1 },
    })
    .png()
    .toBuffer();

  const cardSvg = `<svg width="${cellW}" height="${cellH}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${cellW}" height="${cellH}" rx="12" fill="#2A1E1A" stroke="#FF5A00" stroke-width="2"/>
    <rect x="8" y="8" width="${cellW - 16}" height="${imgBoxH - 12}" rx="8" fill="#1E1512"/>
    <text x="12" y="${imgBoxH + 22}" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="14" font-weight="bold">${item.label.replace(/&/g, '&amp;')}</text>
    <text x="12" y="${imgBoxH + 42}" fill="#FF5A00" font-family="Arial, sans-serif" font-size="11" font-weight="bold">${item.ref.replace(/&/g, '&amp;')}</text>
    <text x="12" y="${imgBoxH + 62}" fill="#FFF4E8" font-family="Arial, sans-serif" font-size="11">${item.out} • ${item.width}x${item.height} • ${item.kb} KB</text>
  </svg>`;

  composites.push({ input: Buffer.from(cardSvg), top: y, left: x });
  composites.push({ input: thumbBuf, top: y + 8, left: x + 8 });
}

const sheetArtifactPath = path.join(artifactDir, 'demo_contact_sheet.png');
const sheetRefPath = path.join(refOutDir, 'demo-contact-sheet.png');

await sharp({
  create: { width: sheetW, height: sheetH, channels: 4, background: { r: 30, g: 21, b: 18, alpha: 1 } },
})
  .composite(composites)
  .png({ compressionLevel: 8 })
  .toFile(sheetArtifactPath);

fs.copyFileSync(sheetArtifactPath, sheetRefPath);
console.log('Contact sheet saved:', sheetArtifactPath);
