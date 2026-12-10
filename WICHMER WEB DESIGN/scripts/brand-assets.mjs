// Builds brand images from src/assets/brand/logo-source.png (white + lime on black):
//   node scripts/brand-assets.mjs
// Outputs: src/assets/brand/wichmer-mark.png, wichmer-lockup.png (transparent),
//          public/favicon-32.png, icon-512.png, apple-touch-icon.png, og-image.jpg
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
const p = (rel) => fileURLToPath(new URL(rel, import.meta.url));
const SRC = p('../src/assets/brand/logo-source.png');
const FOREST = '#153B2D';

// Black → transparent, keeping white and lime crisp (alpha = brightest channel).
async function keyOutBlack(region) {
  const { data, info } = await sharp(SRC).extract(region).raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, o = 0; i < data.length; i += info.channels, o += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const a = Math.max(r, g, b);
    out[o] = a ? Math.min(255, Math.round((r * 255) / a)) : 0;
    out[o + 1] = a ? Math.min(255, Math.round((g * 255) / a)) : 0;
    out[o + 2] = a ? Math.min(255, Math.round((b * 255) / a)) : 0;
    out[o + 3] = a;
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png();
}

// Sample the lime from the logo so the accent matches the real mark.
{
  const { data, info } = await sharp(SRC).raw().toBuffer({ resolveWithObject: true });
  let n = 0, R = 0, G = 0, B = 0;
  for (let i = 0; i < data.length; i += info.channels) {
    if (data[i + 1] > 220 && data[i] > 120 && data[i] < 215 && data[i + 2] < 60) { n++; R += data[i]; G += data[i + 1]; B += data[i + 2]; }
  }
  const hex = '#' + [R, G, B].map((v) => Math.round(v / n).toString(16).padStart(2, '0')).join('');
  console.log('lime sampled from logo:', hex, `(${n} px)`);
}

const MARK = { left: 455, top: 205, width: 640, height: 355 };      // the W only
const LOCKUP = { left: 265, top: 205, width: 1000, height: 590 };   // W + WICHMER + WEB DESIGN

const mark = await keyOutBlack(MARK);
await mark.clone().toFile(p('../src/assets/brand/wichmer-mark.png'));
const lockup = await keyOutBlack(LOCKUP);
const lockupBuf = await lockup.clone().toBuffer();
await sharp(lockupBuf).toFile(p('../src/assets/brand/wichmer-lockup.png'));

const markBuf = await mark.clone().toBuffer();
const icon = async (size, file, pad = 0.2) => {
  const inner = Math.round(size * (1 - pad * 2));
  const m = await sharp(markBuf).resize({ width: inner, height: inner, fit: 'inside' }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 3, background: FOREST } })
    .composite([{ input: m, gravity: 'centre' }]).png().toFile(p(`../public/${file}`));
};
await icon(32, 'favicon-32.png', 0.08);
await icon(512, 'icon-512.png');
await icon(180, 'apple-touch-icon.png');

const lk = await sharp(lockupBuf).resize({ height: 420, fit: 'inside' }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: FOREST } })
  .composite([{ input: lk, gravity: 'centre' }]).jpeg({ quality: 88 }).toFile(p('../public/og-image.jpg'));
console.log('brand assets written');
