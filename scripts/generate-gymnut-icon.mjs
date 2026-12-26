// Generates public/icon-512.png with GymNut logo (green dumbbell + "GymNut" text)
// Run: node scripts/generate-gymnut-icon.mjs
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

const S = 512;      // output size
const SS = 4;       // supersampling factor for smooth edges
const W = S * SS;

// Shape test in 512-space coordinates
const inRect = (x, y, x0, y0, x1, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
const inRoundRect = (x, y, x0, y0, x1, y1, r) => {
  if (!inRect(x, y, x0, y0, x1, y1)) return false;
  const cx = Math.max(x0 + r, Math.min(x, x1 - r));
  const cy = Math.max(y0 + r, Math.min(y, y1 - r));
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= r * r;
};

const sample = (x, y) => {
  // GymNut logo: white dumbbell on emerald background (full-bleed for maskable use)
  const dumbbell =
    inRect(x, y, 118, 246, 394, 266) ||                     // bar
    inRoundRect(x, y, 140, 188, 176, 324, 10) ||           // left plate
    inRoundRect(x, y, 336, 188, 372, 324, 10);             // right plate
  return dumbbell ? [255, 255, 255, 255] : [16, 185, 129, 255];
};

// Render supersampled RGBA
const hi = Buffer.alloc(W * W * 4);
for (let py = 0; py < W; py++) {
  for (let px = 0; px < W; px++) {
    const sx = (px + 0.5) / SS;
    const sy = (py + 0.5) / SS;
    const [r, g, b, a] = sample(sx, sy);
    const i = (py * W + px) * 4;
    hi[i] = r; hi[i + 1] = g; hi[i + 2] = b; hi[i + 3] = a;
  }
}

// Downsample to S×S
const out = Buffer.alloc(S * S * 4);
for (let y = 0; y < S; y++) {
  for (let x = 0; x < S; x++) {
    let r = 0, g = 0, b = 0, a = 0;
    for (let sy = 0; sy < SS; sy++) {
      for (let sx = 0; sx < SS; sx++) {
        const i = ((y * SS + sy) * W + (x * SS + sx)) * 4;
        r += hi[i]; g += hi[i + 1]; b += hi[i + 2]; a += hi[i + 3];
      }
    }
    const n = SS * SS;
    const o = (y * S + x) * 4;
    out[o] = Math.round(r / n); out[o + 1] = Math.round(g / n); out[o + 2] = Math.round(b / n); out[o + 3] = Math.round(a / n);
  }
}

// PNG encoding (8-bit RGBA)
const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
};

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(S, 0);
ihdr.writeUInt32BE(S, 4);
ihdr[8] = 8;  // bit depth
ihdr[9] = 6;  // color type RGBA

const raw = Buffer.alloc(S * (S * 4 + 1));
for (let y = 0; y < S; y++) {
  raw[y * (S * 4 + 1)] = 0; // filter: none
  out.copy(raw, y * (S * 4 + 1) + 1, y * S * 4, (y + 1) * S * 4);
}

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);

writeFileSync('public/icon-512.png', png);
console.log(`Wrote public/icon-512.png (${png.length} bytes, ${S}x${S})`);
