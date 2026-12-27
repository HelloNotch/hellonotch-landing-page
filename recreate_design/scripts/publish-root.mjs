// Copies the built site to the repository root, which is what GitHub Pages serves.
import { cpSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, '..', 'dist');
const root = join(here, '..', '..');

if (!existsSync(join(dist, 'index.html'))) throw new Error('Run the build first: dist/index.html is missing');

const copy = [
  'index.html',
  '404.html',
  'assets',
  'for',
  'customers',
  'bidding',
  'robots.txt',
  'sitemap.xml',
  'llms.txt',
  'about.html',
  'contact.html',
];

for (const entry of copy) {
  const src = join(dist, entry);
  const dest = join(root, entry);
  if (!existsSync(src)) throw new Error(`dist/${entry} is missing; run build first`);
  rmSync(dest, { recursive: true, force: true });
  cpSync(src, dest, { recursive: true });
}

const legacyLight = join(root, 'index-light.html');
if (existsSync(legacyLight)) rmSync(legacyLight);

console.log(
  'publish-root: copied index.html, 404.html, assets/, for/, customers/, bidding/, robots.txt, sitemap.xml, llms.txt, about.html, contact.html to the repository root (removed index-light.html if present)',
);