import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { DemoButton } from '../components/Layout';
import { PanelMock, ProductWindow } from '../components/ProductMock';
import { FaqSection } from '../components/FaqSection';
import { CtaBand, ProofSection } from '../components/Sections';
import { buyers, homeLevel, homeSelectTable, type Panel, type ProductTable } from '../data/buyers';
import { HOME_HERO_EYEBROW, HOME_HERO_HEADLINE, WHAT_IS_NOTCH } from '../data/marketing';

/** Visible hero lead only; homepage meta description uses HOME_DESCRIPTION in usePageMeta / prerender. */
const HOME_HERO_LEAD =
  'Notch turns spec books and plan sets into quote requests, puts vendor pricing side by side, and keeps every order on track through delivery.';
import { usePageMeta } from '../hooks/usePageMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function HomePage() {
  usePageMeta();
  useScrollReveal();

  return (
    <>
      <HeroSection />
      <LogosSection />
      <WhatIsNotchSection />
      <WhoSection />
      <HowSection />
      <ProofSection />
      <FaqSection />
      <CtaBand
        title="Get started with any project."
        text="Send us a spec book or a plan set and we will show you how Notch can transform your bid process."
      />
    </>
  );
}

function HeroSection() {
  const buyer = buyers[0];

  return (
    <section className="n-hero">
      <div className="n-wrap n-hero__inner">
        <div className="n-hero__top reveal">
          <div className="n-hero__title-col">
            <p className="n-eyebrow">{HOME_HERO_EYEBROW}</p>
            <h1 className="n-h1">{HOME_HERO_HEADLINE}</h1>
          </div>
          <div className="n-hero__side">
            <p className="n-lead">{HOME_HERO_LEAD}</p>
            <div className="n-actions">
              <DemoButton />
              <a
                href="#how"
                className="n-link"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('how')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
              >
                See how it works
              </a>
            </div>
          </div>
        </div>

        <div className="reveal">
          <ProductWindow table={buyer.table} animate />
        </div>
      </div>
    </section>
  );
}

function WhatIsNotchSection() {
  return (
    <section className="n-section n-section--tight" id="what-is-notch">
      <div className="n-wrap n-what reveal">
        <h2 className="n-h2">What is Notch?</h2>
        <p className="n-copy n-what__body">{WHAT_IS_NOTCH}</p>
      </div>
    </section>
  );
}

function LogosSection() {
  const logos = [
    { src: '/Lightstone-logo-cmyk-red-LRG.png', alt: 'Lightstone Group', height: 20 },
    { src: '/Moxy_Hotels_logo.svg', alt: 'Moxy Hotels', height: 30 },
    { src: '/waterloo-logo.png', alt: 'Waterloo', height: 13 },
    { src: '/sway-logo.png', alt: 'Sway', height: 24 },
  ];

  return (
    <section className="n-logos">
      <div className="n-wrap n-logos__inner">
        <p className="n-logos__label">Trusted by the teams behind great spaces</p>
        <div className="n-logos__row">
          {logos.map((logo) => (
            <img key={logo.alt} src={logo.src} alt={logo.alt} style={{ height: logo.height }} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoSection() {
  return (
    <section className="n-section" id="who">
      <div className="n-wrap">
        <div className="n-head reveal">
          <p className="n-eyebrow">Who it&rsquo;s for</p>
          <h2 className="n-h2">One platform, set up for the way your team buys.</h2>
        </div>
        <div className="n-cards">
          {buyers.map((b) => (
            <Link key={b.slug} to={`/for/${b.slug}`} className="n-card reveal">
              <h3 className="n-card__title">{b.name}</h3>
              <p className="n-copy">{b.card.text}</p>
              <span className="n-card__more">Notch for {b.tab.toLowerCase()}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const HOW_STEPS: { title: string; text: string; panel?: Panel; table?: ProductTable }[] = [
  {
    title: 'Import in minutes, not days',
    text: 'Drop in a spec book or plan set. Notch reads it page by page and builds the product list, with the source page behind every line.',
    panel: buyers[0].features[0].panel,
  },
  {
    title: 'Quote requests out to every vendor at once',
    text: 'Vendors price line by line in their own portal. When specs change, every vendor is notified automatically.',
    table: homeSelectTable,
  },
  {
    title: 'Side by side comparison',
    text: 'Review pricing in a leveled view that shows the low number on each line, plus any comments or substitutions.',
    panel: homeLevel,
  },
  {
    title: 'Award, order and track',
    text: 'Award by each line, issue purchase orders and track shipments from the warehouse to installation.',
    panel: buyers[0].features[2].panel,
  },
];

function HowSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="n-section n-section--alt" id="how">
      <div className="n-wrap">
        <div className="n-head reveal">
          <p className="n-eyebrow">How it works</p>
          <h2 className="n-h2">Built for the way procurement projects actually work.</h2>
        </div>
      </div>
      <div className="n-wrap n-split">
        <div className="n-split__text reveal">
          <ol className="n-steps n-steps--tabs" style={{ marginTop: 0 }}>
            {HOW_STEPS.map((s, i) => (
              <li key={s.title} className={i === active ? 'is-active' : ''}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                >
                  <span className="n-num">0{i + 1}</span>
                  <span>
                    <span className="n-h3">{s.title}</span>
                    <span className="n-copy">{s.text}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div
          className="n-split__visual n-how__visual reveal"
        >
          <div key={active} className="n-how__panel">
            <p className="n-how__label">
              <span className="n-num">0{active + 1}</span>
              {HOW_STEPS[active].title}
            </p>
            {HOW_STEPS[active].table ? (
              <ProductWindow table={HOW_STEPS[active].table!} flat />
            ) : (
              <PanelMock panel={HOW_STEPS[active].panel!} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
