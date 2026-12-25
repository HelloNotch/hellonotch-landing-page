// Copies the built site to the repository root, which is what GitHub Pages serves.
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, '..', 'dist');
const root = join(here, '..', '..');

if (!existsSync(join(dist, 'index.html'))) throw new Error('Run the build first: dist/index.html is missing');

for (const entry of ['index.html', '404.html', 'assets', 'for', 'customers']) {
  cpSync(join(dist, entry), join(root, entry), { recursive: true });
}

const referenced = new Set();
const assetRef = /\/assets\/(index-[^"'\s>]+)/g;

function collectRefsFromHtml(filePath) {
  const html = readFileSync(filePath, 'utf8');
  for (const match of html.matchAll(assetRef)) {
    referenced.add(match[1]);
  }
}

function walkHtml(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      walkHtml(path);
    } else if (name.endsWith('.html')) {
      collectRefsFromHtml(path);
    }
  }
}

for (const top of ['index.html', '404.html']) {
  collectRefsFromHtml(join(root, top));
}
for (const dir of ['for', 'customers']) {
  const path = join(root, dir);
  if (existsSync(path)) walkHtml(path);
}

const assetsDir = join(root, 'assets');
let removed = 0;
for (const name of readdirSync(assetsDir)) {
  if (!/^index-[^/]+\.(js|css)$/.test(name)) continue;
  if (!referenced.has(name)) {
    rmSync(join(assetsDir, name));
    removed += 1;
  }
}

console.log(
  `publish-root: copied index.html, 404.html, assets/, for/ and customers/ to the repository root; removed ${removed} stale index bundle(s)`,
);