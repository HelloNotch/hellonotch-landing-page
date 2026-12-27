// Single source for marketing routes: HTML pages, sitemap.xml and llms.txt.
// Keep slugs in step with src/app/App.tsx and src/app/data/buyers.ts.
// Home title/description mirror content/marketing.json and src/app/data/marketing.ts.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const marketing = JSON.parse(
  readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', 'content', 'marketing.json'), 'utf8'),
);

export const SITE = 'https://www.hellonotch.com';

export const ROUTES = [
  {
    path: '/',
    title: marketing.home.title,
    description: marketing.home.description,
  },
  {
    path: '/for/hotels',
    title: 'FF&E procurement software for hotels | Notch',
    description:
      'Run hotel FF&E and OS&E purchasing in one place, from the spec book to delivery, for new builds, renovations and brand PIPs.',
    breadcrumbName: 'Hotels',
    faq: [
      {
        question: 'Can I use Notch for a PIP or a renovation?',
        answer:
          'Yes. Start from the spec book for the renovation, the same way you would for a new build.',
      },
      {
        question: 'Does Notch handle OS&E as well as FF&E?',
        answer: 'Yes. Both can be imported, quoted and ordered in the same project.',
      },
    ],
  },
  {
    path: '/for/design-and-purchasing',
    title: 'FF&E purchasing software for design and purchasing teams | Notch',
    description:
      'Import a spec book, send quote requests to every vendor at once, compare pricing side by side and track orders through delivery.',
    breadcrumbName: 'Design and purchasing',
  },
  {
    path: '/for/homebuilders',
    title: 'Purchasing software for homebuilders | Notch',
    description:
      'Send plans to trades and suppliers, compare quotes side by side, and export awarded prices to your ERP or accounting system.',
    breadcrumbName: 'Homebuilders',
  },
  {
    path: '/for/construction',
    title: 'Bid leveling software for general contractors | Notch',
    description:
      'Break plans and specs into scope by trade, collect subcontractor and vendor quotes in one place, and see what each one covers and leaves out.',
    breadcrumbName: 'Construction',
  },
  {
    path: '/for/higher-ed',
    title: 'Furniture bidding software for universities and public institutions | Notch',
    description:
      'Run every furniture and equipment bid through one consistent, documented process, with every vendor on the same information and a clear record behind each award.',
    breadcrumbName: 'Higher ed and public institutions',
  },
  {
    path: '/customers/statewide-university',
    title: 'Case study: a statewide public university system streamlines FF&E bidding | Notch',
    description:
      'How a statewide public university system cut bid processing time by 75% and saved 60+ hours on large projects with Notch.',
    breadcrumbName: 'Case study',
  },
];

export function canonicalUrl(path) {
  return path === '/' ? `${SITE}/` : `${SITE}${path}/`;
}