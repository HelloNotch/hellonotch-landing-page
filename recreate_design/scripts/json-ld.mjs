import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, canonicalUrl } from './routes.mjs';

const marketing = JSON.parse(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'content', 'marketing.json'), 'utf8'),
);

const ORG_ID = `${SITE}/#organization`;

export function organizationNode() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Notch',
    legalName: 'Notch Procurement, Inc.',
    url: SITE,
    logo: `${SITE}/favicon.svg`,
    email: 'team@hellonotch.com',
  };
}

function softwareApplicationNode() {
  return {
    '@type': 'SoftwareApplication',
    name: 'Notch',
    applicationCategory: 'BusinessApplication',
    description: marketing.whatIsNotch,
    url: canonicalUrl('/'),
  };
}

function faqPageNodeFromItems(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function faqPageNode() {
  return faqPageNodeFromItems(marketing.faq);
}

function breadcrumbNode(route) {
  const name = route.breadcrumbName ?? route.title.replace(/ \| Notch$/, '');
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: canonicalUrl('/'),
      },
      {
        '@type': 'ListItem',
        position: 2,
        name,
        item: canonicalUrl(route.path),
      },
    ],
  };
}

function articleNode(route) {
  return {
    '@type': 'Article',
    headline: 'Statewide public university system streamlines FF&E bidding with Notch',
    description: route.description,
    url: canonicalUrl(route.path),
    publisher: { '@id': ORG_ID },
  };
}

/** @param {{ path: string, title: string, description: string, breadcrumbName?: string }} route */
export function jsonLdForRoute(route) {
  const graph = [organizationNode()];
  if (route.path === '/') {
    graph.push(softwareApplicationNode(), faqPageNode());
  } else if (route.path.startsWith('/customers/')) {
    graph.push(breadcrumbNode(route), articleNode(route));
  } else if (route.faq?.length) {
    graph.push(breadcrumbNode(route), faqPageNodeFromItems(route.faq));
  } else if (route.path !== '/') {
    graph.push(breadcrumbNode(route));
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function jsonLdHead(route) {
  const data = jsonLdForRoute(route);
  return `  <script type="application/ld+json">${JSON.stringify(data)}</script>`;
}