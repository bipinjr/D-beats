// Converts originals in images-src/ to web-ready WebP in public/images/dbeats/. Run: npm run images
// Sources are Instagram-sized (≤640px), so one size each; add a 1280px variant once Asif sends originals.
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';

const SRC = 'images-src';
const OUT = 'public/images/dbeats';
mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(SRC)) {
  if (!/\.(jpe?g|png|webp)$/i.test(f)) continue;
  const name = f.replace(/\.\w+$/, '');
  await sharp(`${SRC}/${f}`).rotate().resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${OUT}/${name}.webp`);
  console.log('ok', name);
}
