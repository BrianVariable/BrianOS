// Rasterizes public/icon.svg into the PNG sizes the PWA manifest and iOS
// home screen need. Run with: node scripts/gen-icons.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const svg = await readFile(join(root, 'public', 'icon.svg'));

const targets = [
  { file: 'icon-192.png', size: 192 },
  { file: 'icon-512.png', size: 512 },
  { file: 'apple-touch-icon.png', size: 180 },
];

for (const { file, size } of targets) {
  const png = await sharp(svg).resize(size, size).png().toBuffer();
  await writeFile(join(root, 'public', file), png);
  console.log(`wrote public/${file} (${size}x${size})`);
}
