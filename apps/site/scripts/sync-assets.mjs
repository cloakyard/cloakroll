import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
mkdirSync('public/images', {recursive:true});
for (const mode of ['light','dark']) copyFileSync(`../../assets/screenshots/library-${mode}.png`, `public/images/library-${mode}.png`);
copyFileSync('../../assets/social/og.png', 'public/og.png');
// Retire the generated mark crop left by an earlier local build.
rmSync('public/glass/exposure.svg', { force: true });
