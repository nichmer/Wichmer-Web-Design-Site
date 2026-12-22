// Contrast checker: node scripts/contrast.mjs  (or: node scripts/contrast.mjs "#fff" "#153b2d")
import { readFileSync } from 'node:fs';
const L = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const C = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const args = process.argv.slice(2);
if (args.length === 2) { console.log(C(args[0], args[1]).toFixed(2) + ':1'); process.exit(0); }
const css = readFileSync(new URL('../src/styles/brand.css', import.meta.url), 'utf8');
const t = Object.fromEntries([...css.matchAll(/--color-([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2]]));
const pairs = [
  ['ink', 'tan', 4.5], ['forest', 'tan', 4.5], ['tan', 'forest', 4.5], ['tan', 'forest-deep', 4.5], ['tan', 'forest-mid', 4.5],
  ['ink', 'warm', 4.5], ['mute', 'warm', 4.5], ['mute', 'warm-deep', 4.5], ['forest', 'warm', 4.5],
  ['on-forest', 'forest', 4.5], ['on-forest-mute', 'forest', 4.5], ['on-forest-mute', 'forest-deep', 4.5], ['on-forest', 'forest-mid', 4.5], ['sage', 'forest', 4.5],
  ['ink', 'tan-hover', 4.5],
  ['on-forest', 'black', 4.5], ['on-forest-mute', 'black', 4.5], ['tan', 'black', 4.5], ['tan-hover', 'black', 4.5], ['sage', 'black', 4.5], ['black', 'tan', 4.5], ['tan-hover', 'forest', 4.5],
];
let fail = 0;
for (const [fg, bg, min] of pairs) {
  const r = C(t[fg], t[bg]); if (r < min) fail++;
  console.log(`${r >= min ? 'PASS' : 'FAIL'}  ${fg} on ${bg}`.padEnd(38, ' ') + `${r.toFixed(2)}:1  (min ${min})`);
}
process.exit(fail ? 1 : 0);
