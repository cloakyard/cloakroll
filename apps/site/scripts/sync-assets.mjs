import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
mkdirSync('public/images', {recursive:true});
for (const mode of ['light','dark']) copyFileSync(`../../assets/screenshots/library-${mode}.png`, `public/images/library-${mode}.png`);
copyFileSync('../../assets/social/og.png', 'public/og.png');

// The strip supplies its own physical stock. Print only the mark's actual exposure
// in the first frame, including its adaptive apricot sun and frosted violet ridges.
const negative = readFileSync('public/cloakroll-mark.svg', 'utf8');
for (const id of ['field', 'perforated-film-stock', 'mountain-exposure', 'frosted-foreground']) {
  if (!negative.includes(`id="${id}"`)) throw new Error(`Missing CloakRoll mark layer: ${id}`);
}
mkdirSync('public/glass', { recursive: true });
writeFileSync('public/glass/exposure.svg', negative
  .replace('viewBox="0 0 128 128"', 'viewBox="19.4 34.25 89.2 59.5"')
  .replace('<g id="field">', '<g id="field" display="none">')
  .replace('<g id="perforated-film-stock"', '<g id="perforated-film-stock" display="none"')
  .replaceAll('transform="rotate(-4 64 64)"', ''));
