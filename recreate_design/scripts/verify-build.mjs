import { execSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROUTES, canonicalUrl } from './routes.mjs';

const dist = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist');
const repoRoot = join(dist, '..', '..');
const MIN_WORDS = 200;

function bodyWordCount(html) {
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? '';
  const stripped = body
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return stripped ? stripped.split(' ').length : 0;
}

const decodeHtml = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<');

function assertMeta(html, route) {
  const title = decodeHtml(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decodeHtml(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const errors = [];
  if (title !== route.title) errors.push(`title mismatch (got "${title}")`);
  if (desc !== route.description) errors.push('description mismatch');
  if (canonical !== canonicalUrl(route.path)) errors.push(`canonical mismatch (got "${canonical}")`);
  return errors;
}

function findHtmlFiles(dir, base = '') {
  const files = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const rel = base ? `${base}/${name}` : name;
    if (statSync(path).isDirectory()) files.push(...findHtmlFiles(path, rel));
    else if (name.endsWith('.html')) files.push({ path, rel });
  }
  return files;
}

let failed = false;

for (const route of ROUTES) {
  const file =
    route.path === '/'
      ? join(dist, 'index.html')
      : join(dist, route.path.slice(1), 'index.html');
  const html = readFileSync(file, 'utf8');
  const words = bodyWordCount(html);
  const metaErrors = assertMeta(html, route);
  if (words < MIN_WORDS) {
    console.error(`${route.path}: only ${words} body words (need ${MIN_WORDS}+)`);
    failed = true;
  }
  if (metaErrors.length) {
    console.error(`${route.path}: ${metaErrors.join('; ')}`);
    failed = true;
  }
  if (!html.includes('<div id="root">') || html.includes('<div id="root"></div>')) {
    console.error(`${route.path}: missing prerendered #root content`);
    failed = true;
  }
}

const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
if (!sitemap.startsWith('<?xml') || !sitemap.includes('</urlset>')) {
  console.error('sitemap.xml is not valid XML');
  failed = true;
}

for (const name of ['robots.txt', 'llms.txt']) {
  if (!statSync(join(dist, name)).isFile()) {
    console.error(`missing ${name}`);
    failed = true;
  }
}

const blockedLocationDetail = Buffer.from('VGV4YXM=', 'base64').toString('utf8');
const blockedPattern = new RegExp(
  blockedLocationDetail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  'i',
);

function listTrackedFiles() {
  return execSync('git ls-files', { cwd: repoRoot, encoding: 'utf8' })
    .trim()
    .split('\n')
    .filter(Boolean);
}

for (const rel of listTrackedFiles()) {
  const path = join(repoRoot, rel);
  let text;
  try {
    text = readFileSync(path, 'utf8');
  } catch {
    continue;
  }
  if (blockedPattern.test(text)) {
    console.error(`${rel}: contains a disallowed location detail`);
    failed = true;
  }
}

if (failed) process.exit(1);
console.log('verify-build: all routes passed word count and metadata checks');