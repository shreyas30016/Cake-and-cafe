import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const artifactDir = 'C:\\Users\\shrey\\.gemini\\antigravity\\brain\\66a9bae5-9e71-4776-bbec-29a1192a5da2';
const refDir = 'a:\\EditoLabs\\7th-heaven-kankavli\\reference-images';
const outDemoDir = 'a:\\EditoLabs\\7th-heaven-kankavli\\public\\assets\\demo';
const sheetOut = 'a:\\EditoLabs\\7th-heaven-kankavli\\reference\\image-contact-sheet.png';

fs.mkdirSync(outDemoDir, { recursive: true });
fs.mkdirSync(path.dirname(sheetOut), { recursive: true });

// Remove legacy hero-cake.png now that hero-cake.webp is the real photo
const oldPng = path.join(outDemoDir, 'hero-cake.png');
if (fs.existsSync(oldPng)) fs.unlinkSync(oldPng);

const MAPPINGS = [
  { out: 'hero-cake.webp', src: 'hero_cake_v3_1797170408464.jpg', ref: 'cake-red-velvet.jpg', w: 800, h: 800 },
  { out: 'red-velvet.webp', src: 'red_velvet_v3_1797170353589.jpg', ref: 'cake-red-velvet.jpg', w: 800, h: 800 },
  { out: 'burger-fries.webp', src: 'burger_fries_v3_1797170352349.jpg', ref: 'food-burger-peach-tea.jpg', w: 800, h: 800 },
  { out: 'peach-iced-tea.webp', src: 'peach_iced_tea_v3_1797170353287.jpg', ref: 'food-burger-peach-tea.jpg', w: 800, h: 800 },
  { out: 'iced-americano.webp', src: 'iced_americano_v3_1797170361255.jpg', ref: 'drink-iced-americano.jpg', w: 800, h: 800 },
  { out: 'cheesecake.webp', src: 'cheesecake_v3_1797170456493.jpg', ref: 'pastry-cheesecake.jpg', w: 800, h: 800 },
  { out: 'chocolate-shake.webp', src: 'chocolate_shake_v3_1797170355627.jpg', ref: 'food-choc-shake.jpg', w: 800, h: 800 },
  { out: 'custom-vehicle-cake.webp', src: 'custom_vehicle_cake_v3_1797170408958.jpg', ref: 'cake-thar-jeep.jpg', w: 800, h: 800 },
  { out: 'ambience-brick-wall.webp', src: 'ambience_brick_wall_v3_1797170406288.jpg', ref: 'interior-brick-wall.jpg', w: 1600, h: 900 },
  { out: 'ambience-edison-bulbs.webp', src: 'ambience_edison_bulbs_v3_1797170453836.jpg', ref: 'interior-bulbs-ceiling.jpg', w: 1600, h: 900 },
  { out: 'ambience-pastry-counter.webp', src: 'ambience_pastry_counter_v3_1797170357800.jpg', ref: 'interior-story-1.jpg', w: 1600, h: 900 },
  { out: 'flavour-chocolate.webp', src: 'flavour_chocolate_v3_1797170453235.jpg', ref: 'cake-red-velvet.jpg', w: 800, h: 800 },
  { out: 'flavour-butterscotch.webp', src: 'flavour_butterscotch_v3_1797170452731.jpg', ref: 'pastry-cheesecake.jpg', w: 800, h: 800 },
];

for (const item of MAPPINGS) {
  const srcPath = path.join(artifactDir, item.src);
  const outPath = path.join(outDemoDir, item.out);
  let quality = 84;
  let buf;
  do {
    buf = await sharp(srcPath)
      .resize(item.w, item.h, { fit: 'cover' })
      .webp({ quality })
      .toBuffer();
    quality -= 6;
  } while (buf.length >= 200 * 1024 && quality >= 50);

  fs.writeFileSync(outPath, buf);
  console.log(`Saved ${item.out}: ${item.w}x${item.h}, ${(buf.length / 1024).toFixed(1)} KB (q=${quality + 6})`);
}

// Reuse custom-vehicle-cake.webp for theme-vehicle.webp as explicitly allowed
fs.copyFileSync(path.join(outDemoDir, 'custom-vehicle-cake.webp'), path.join(outDemoDir, 'theme-vehicle.webp'));
console.log('Copied custom-vehicle-cake.webp -> theme-vehicle.webp');

// Build /reference/image-contact-sheet.png (Generated beside Reference, labeled with filename)
const tileW = 240;
const tileH = 180;
const pairW = tileW * 2 + 28;
const rowH = tileH + 56;
const cols = 2;
const rows = Math.ceil(MAPPINGS.length / cols);
const canvasW = cols * pairW + 40;
const canvasH = rows * rowH + 90;

const composites = [];
for (let i = 0; i < MAPPINGS.length; i++) {
  const item = MAPPINGS[i];
  const col = i % cols;
  const row = Math.floor(i / cols);
  const x0 = 20 + col * pairW;
  const y0 = 70 + row * rowH;

  const refBuf = await sharp(path.join(refDir, item.ref))
    .resize(tileW, tileH, { fit: 'cover' })
    .png()
    .toBuffer();
  const genBuf = await sharp(path.join(outDemoDir, item.out))
    .resize(tileW, tileH, { fit: 'cover' })
    .png()
    .toBuffer();

  const labelSvg = Buffer.from(
    `<svg width="${pairW - 12}" height="38" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" rx="6" fill="#2A1E1A"/>
      <text x="12" y="24" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFF4E8">${item.out}</text>
      <text x="${tileW + 12}" y="24" font-family="Arial, sans-serif" font-size="12" fill="#FF9F43">Ref: ${item.ref}</text>
    </svg>`
  );

  composites.push({ input: genBuf, left: x0, top: y0 });
  composites.push({ input: refBuf, left: x0 + tileW + 8, top: y0 });
  composites.push({ input: labelSvg, left: x0, top: y0 + tileH + 6 });
}

const headerSvg = Buffer.from(
  `<svg width="${canvasW}" height="56" xmlns="http://www.w3.org/2000/svg">
    <rect width="100%" height="100%" fill="#1E1512"/>
    <text x="20" y="36" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#FF5A00">7TH HEAVEN KANKAVLI — GENERATED (LEFT) vs REFERENCE (RIGHT) [Nano Banana]</text>
  </svg>`
);
composites.push({ input: headerSvg, left: 0, top: 0 });

await sharp({
  create: {
    width: canvasW,
    height: canvasH,
    channels: 4,
    background: '#1E1512',
  },
})
  .composite(composites)
  .png()
  .toFile(sheetOut);

fs.copyFileSync(sheetOut, path.join(artifactDir, 'image-contact-sheet.png'));
console.log('Contact sheet built:', sheetOut);
