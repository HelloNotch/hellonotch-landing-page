// Prerenders every route into dist/, plus robots.txt, sitemap.xml, llms.txt and legacy redirects.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { jsonLdHead } from './json-ld.mjs';
import { ROUTES, SITE, canonicalUrl } from './routes.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, '..', 'dist');
const NOT_FOUND_PATH = '/__not_found__';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const shell = readFileSync(join(dist, 'index.html'), 'utf8');

for (const tag of ['reb2b', 'googletagmanager.com/gtag/js', '<meta name="description"']) {
  if (!shell.includes(tag)) throw new Error(`index.html is missing "${tag}"; refusing to write pages without it`);
}

const { render } = await import(pathToFileURL(join(dist, 'server', 'entry-server.js')).href);

const withMeta = (html, { title, description, path, extraHead = '' }) => {
  const canonical = `<link rel="canonical" href="${canonicalUrl(path)}" />`;
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${esc(description)}" />`,
    );
  out = out.includes('rel="canonical"')
    ? out.replace(/<link rel="canonical" href="[^"]*" \/>/, canonical)
    : out.replace('</head>', `  ${canonical}\n    </head>`);
  if (extraHead) out = out.replace('</head>', `${extraHead}\n    </head>`);
  return out;
};

const injectApp = (html, url) => {
  const appHtml = render(url);
  return html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
};

for (const route of ROUTES) {
  const file =
    route.path === '/'
      ? join(dist, 'index.html')
      : join(dist, route.path.slice(1), 'index.html');
  if (route.path !== '/') mkdirSync(dirname(file), { recursive: true });
  const page = injectApp(
    withMeta(shell, { ...route, extraHead: jsonLdHead(route) }),
    route.path,
  );
  writeFileSync(file, page);
}

const notFoundHead = '  <meta name="robots" content="noindex" />';
const notFoundTitle = 'Page not found | Notch';
const notFoundDescription = 'The page you requested was not found on hellonotch.com.';
writeFileSync(
  join(dist, '404.html'),
  injectApp(
    withMeta(shell, {
      path: '/',
      title: notFoundTitle,
      description: notFoundDescription,
      extraHead: notFoundHead,
    }),
    NOT_FOUND_PATH,
  ),
);

const lastmod = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${esc(canonicalUrl(r.path))}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

const home = ROUTES[0];
const llms = `${home.title}
${home.description}

${ROUTES.map((r) => `- ${r.title}: ${canonicalUrl(r.path)}`).join('\n')}
`;
writeFileSync(join(dist, 'llms.txt'), llms);

const robots = `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${SITE}/sitemap.xml
`;
writeFileSync(join(dist, 'robots.txt'), robots);

const legacyRedirect = (title) => `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta http-equiv="refresh" content="0; url=${SITE}/" />
    <link rel="canonical" href="${SITE}/" />
    <title>${esc(title)}</title>
  </head>
  <body>
    <p>This page has moved. <a href="${SITE}/">Go to the Notch homepage</a>.</p>
  </body>
</html>
`;

mkdirSync(join(dist, 'bidding'), { recursive: true });
writeFileSync(join(dist, 'bidding', 'index.html'), legacyRedirect('Redirecting | Notch'));
writeFileSync(join(dist, 'about.html'), legacyRedirect('Redirecting | Notch'));
writeFileSync(join(dist, 'contact.html'), legacyRedirect('Redirecting | Notch'));

console.log(`postbuild: prerendered ${ROUTES.length} routes, 404.html, robots.txt, sitemap.xml, llms.txt, and 3 legacy redirects`);