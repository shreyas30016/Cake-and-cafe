import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const demoDir = path.join(process.cwd(), 'public', 'assets', 'demo');
const mobileDir = path.join(demoDir, 'mobile');
fs.mkdirSync(mobileDir, { recursive: true });

const files = fs.readdirSync(demoDir).filter((f) => f.endsWith('.webp'));

for (const file of files) {
  const fullPath = path.join(demoDir, file);
  const inputBuf = fs.readFileSync(fullPath);
  const meta = await sharp(inputBuf).metadata();
  const w = meta.width ?? 800;
  const h = meta.height ?? 800;
  const isWide = w > h;
  const isPortrait = h > w;

  // Re-compress main image so every single file is cleanly under 140 KB
  if (inputBuf.length > 140 * 1024) {
    let q = 74;
    let outBuf = inputBuf;
    while (q >= 50) {
      outBuf = await sharp(inputBuf).webp({ quality: q }).toBuffer();
      if (outBuf.length <= 135 * 1024) break;
      q -= 6;
    }
    fs.writeFileSync(fullPath, outBuf);
    console.log(`Recompressed ${file}: ${(inputBuf.length / 1024).toFixed(1)}KB -> ${(outBuf.length / 1024).toFixed(1)}KB`);
  }

  // Generate compact mobile srcset variant (480x480 square, 760x428 wide, 540x720 portrait)
  const mw = isWide ? 760 : isPortrait ? 540 : 480;
  const mh = isWide ? 428 : isPortrait ? 720 : 480;
  const mobOut = path.join(mobileDir, file);
  const mobBuf = await sharp(inputBuf)
    .resize(mw, mh, { fit: 'cover' })
    .webp({ quality: 72 })
    .toBuffer();
  fs.writeFileSync(mobOut, mobBuf);
  console.log(`Mobile variant mobile/${file}: ${mw}x${mh}, ${(mobBuf.length / 1024).toFixed(1)} KB`);
}
