import * as THREE from 'three';

let cachedButtercreamBump: THREE.CanvasTexture | null = null;
let cachedButtercreamRoughness: THREE.CanvasTexture | null = null;
let cachedGoldBoardMap: THREE.CanvasTexture | null = null;
let cachedShadowMap: THREE.CanvasTexture | null = null;

export function getButtercreamMaps(): {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  if (cachedButtercreamBump && cachedButtercreamRoughness) {
    return { bumpMap: cachedButtercreamBump, roughnessMap: cachedButtercreamRoughness };
  }

  const size = 256;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#c8c8c8';
  rCtx.fillRect(0, 0, size, size);

  // Subtle horizontal palette-knife cream ridges + fine micro-texture
  for (let y = 0; y < size; y += 3) {
    const wave = Math.sin(y * 0.25) * 14 + Math.cos(y * 0.09) * 10;
    const shade = Math.max(90, Math.min(180, Math.round(132 + wave)));
    bCtx.fillStyle = `rgb(${shade},${shade},${shade})`;
    bCtx.fillRect(0, y, size, 2);

    const rShade = Math.max(170, Math.min(235, Math.round(200 - wave * 0.6)));
    rCtx.fillStyle = `rgb(${rShade},${rShade},${rShade})`;
    rCtx.fillRect(0, y, size, 2);
  }

  // Deterministic pseudo-random soft crumb specks so it never triggers random jitter
  let seed = 42;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 650; i++) {
    const x = nextRand() * size;
    const y = nextRand() * size;
    const r = 0.8 + nextRand() * 1.8;
    const val = Math.round(115 + nextRand() * 50);
    bCtx.fillStyle = `rgba(${val},${val},${val},0.35)`;
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 1.5);

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(3, 1.5);

  cachedButtercreamBump = bumpMap;
  cachedButtercreamRoughness = roughnessMap;
  return { bumpMap, roughnessMap };
}

export function getGoldBoardMap(): THREE.CanvasTexture {
  if (cachedGoldBoardMap) return cachedGoldBoardMap;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  grad.addColorStop(0, '#E8C56E');
  grad.addColorStop(0.65, '#D4A84A');
  grad.addColorStop(1, '#B3852E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(255, 245, 210, 0.14)';
  ctx.lineWidth = 1;
  for (let r = 12; r < size / 2; r += 6) {
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedGoldBoardMap = tex;
  return tex;
}

export function getContactShadowMap(): THREE.CanvasTexture {
  if (cachedShadowMap) return cachedShadowMap;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(8, 5, 4, 0.68)');
  grad.addColorStop(0.45, 'rgba(12, 7, 5, 0.36)');
  grad.addColorStop(1, 'rgba(12, 7, 5, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedShadowMap = tex;
  return tex;
}

export function createPlaqueTexture(
  message: string,
  plaqueHex = '#2A1812',
  textHex = '#FFF4E8',
  borderHex = '#FF8C3A'
): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = plaqueHex;
  ctx.fillRect(0, 0, width, height);

  // Subtle gold/cream piped border frame
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 14;
  ctx.strokeRect(26, 26, width - 52, height - 52);

  ctx.strokeStyle = 'rgba(255, 244, 232, 0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(46, 46, width - 92, height - 92);

  const cleanMsg = message.trim() || '7th Heaven';
  const fontSize = cleanMsg.length > 22 ? 72 : cleanMsg.length > 14 ? 88 : 108;

  ctx.fillStyle = textHex;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${fontSize}px "Kaushan Script", Georgia, serif`;

  // Word-wrap up to 2 lines cleanly inside plaque
  const words = cleanMsg.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > width - 160 && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);

  const displayLines = lines.slice(0, 2);
  const lineHeight = fontSize * 1.18;
  const startY = height / 2 - ((displayLines.length - 1) * lineHeight) / 2;

  displayLines.forEach((line, i) => {
    ctx.fillText(line, width / 2, startY + i * lineHeight, width - 150);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}
