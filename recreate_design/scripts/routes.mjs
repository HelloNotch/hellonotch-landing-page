// Single source for marketing routes: HTML pages, sitemap.xml and llms.txt.
// Keep slugs in step with src/app/App.tsx and src/app/data/buyers.ts.
export const SITE = 'https://www.hellonotch.com';

export const ROUTES = [
  {
    path: '/',
    title: 'Notch | Modern procurement tools for teams that build and furnish spaces',
    description:
      'Notch turns spec books and plan sets into quote requests, puts vendor pricing side by side, and keeps every order on track through delivery.',
  },
  {
    path: '/for/design-and-purchasing',
    title: 'Notch for design and purchasing | Notch',
    description:
      'Import the spec book, send quote requests to every vendor at once, compare pricing side by side and track orders through delivery.',
  },
  {
    path: '/for/homebuilders',
    title: 'Notch for homebuilders | Notch',
    description:
      'Send plans to trades and suppliers, compare what comes back option by option, and export awarded prices to your ERP or accounting system.',
  },
  {
    path: '/for/construction',
    title: 'Notch for construction | Notch',
    description:
      'Break plans and specs into scope by trade, collect subcontractor and vendor quotes in one place, and see what each one covers and leaves out.',
  },
  {
    path: '/for/higher-ed',
    title: 'Notch for higher ed and public institutions | Notch',
    description:
      'Run competitive furniture and equipment bids with every vendor on the same information and a clear record behind each award.',
  },
  {
    path: '/customers/statewide-university',
    title: 'Case study: a statewide public university system streamlines FF&E bidding | Notch',
    description:
      'How a statewide public university system cut bid processing time by 75% and saved 60+ hours on large projects with Notch.',
  },
];

export function canonicalUrl(path) {
  return path === '/' ? `${SITE}/` : `${SITE}${path}/`;
}