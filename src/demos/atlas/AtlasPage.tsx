import { useEffect, useRef, useState } from 'react';
import '@fontsource/sora/600.css';
import '@fontsource/sora/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import './demo.css';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import { Photo } from '../../lib/photo';
import {
  customerLogos,
  faqs,
  features,
  metrics,
  plans,
  productMock,
  testimonials,
  type Feature,
} from './data';

function AtlasMark() {
  return (
    <svg className="atlas-mark" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      <rect width="28" height="28" rx="7" fill="#3B4FE0" />
      <path d="M7.5 20.5 14 7l6.5 13.5h-3.1L14 13.6l-3.4 6.9H7.5Z" fill="#FFFFFF" />
      <circle cx="14" cy="9" r="1.8" fill="#7DE2BC" />
    </svg>
  );
}

function FeatureIcon({ icon }: { icon: Feature['icon'] }) {
  if (icon === 'funnel') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M5 6h22l-8.2 9.4v8.1l-5.6 2.5v-10.6L5 6Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M11 11h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'cohort') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect x="4" y="5" width="6" height="6" rx="1" fill="currentColor" opacity="0.9" />
        <rect x="12" y="5" width="6" height="6" rx="1" fill="currentColor" opacity="0.62" />
        <rect x="20" y="5" width="6" height="6" rx="1" fill="currentColor" opacity="0.36" />
        <rect x="4" y="13" width="6" height="6" rx="1" fill="currentColor" opacity="0.62" />
        <rect x="12" y="13" width="6" height="6" rx="1" fill="currentColor" opacity="0.4" />
        <rect x="20" y="13" width="6" height="6" rx="1" fill="currentColor" opacity="0.2" />
        <rect x="4" y="21" width="6" height="6" rx="1" fill="currentColor" opacity="0.36" />
        <rect x="12" y="21" width="6" height="6" rx="1" fill="currentColor" opacity="0.22" />
        <rect x="20" y="21" width="6" height="6" rx="1" fill="currentColor" opacity="0.12" />
      </svg>
    );
  }
  if (icon === 'dashboards') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect x="4" y="5" width="24" height="22" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M4 11h24" stroke="currentColor" strokeWidth="2" />
        <path d="M10 21v-5M16 21v-8M22 21v-3" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path d="M8 20h16l3 5H5l3-5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M16 4v5M8.5 7.5l3 3M23.5 7.5l-3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="16" r="4" fill="currentColor" />
    </svg>
  );
}

function ProductMock() {
  return (
    <figure className="atlas-mock" aria-label="Sample Atlas analytics dashboard interface">
      <div className="atlas-mock__chrome">
        <span className="atlas-mock__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="atlas-mock__url">app.atlas.demo / overview</span>
        <span className="atlas-mock__live">Live sample</span>
      </div>
      <div className="atlas-mock__body">
        <aside className="atlas-mock__side" aria-hidden="true">
          <span className="atlas-mock__side-logo">
            <AtlasMark />
          </span>
          {productMock.nav.map((item) => (
            <span key={item.label} className={item.active ? 'is-active' : undefined}>
              {item.label}
            </span>
          ))}
          <span className="atlas-mock__side-foot">Demo workspace</span>
        </aside>
        <div className="atlas-mock__main">
          <div className="atlas-mock__top">
            <div>
              <p className="atlas-mock__eyebrow">Workspace</p>
              <p className="atlas-mock__workspace">{productMock.workspace}</p>
            </div>
            <span className="atlas-mock__range">{productMock.range}</span>
          </div>
          <div className="atlas-mock__stats">
            {productMock.stats.map((stat) => (
              <div key={stat.label} className="atlas-mock__stat">
                <span className="atlas-mock__stat-label">{stat.label}</span>
                <strong>{stat.value}</strong>
                <span className="atlas-mock__stat-delta">{stat.delta}</span>
              </div>
            ))}
          </div>
          <div className="atlas-mock__panels">
            <div className="atlas-mock__chart">
              <div className="atlas-mock__panel-head">
                <span>Weekly active teams</span>
                <span className="atlas-mock__legend">
                  <i /> This quarter
                </span>
              </div>
              <svg viewBox="0 0 360 132" role="img" aria-label="Line chart of weekly active teams trending upward over twelve weeks">
                <defs>
                  <linearGradient id="atlas-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#3B4FE0" stopOpacity="0.22" />
                    <stop offset="1" stopColor="#3B4FE0" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[24, 54, 84, 114].map((y) => (
                  <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="#E4E8F2" strokeWidth="1" />
                ))}
                <path
                  d="M0 104C24 98 34 92 58 94C82 96 96 80 120 78C144 76 158 86 182 72C206 58 220 62 244 50C268 38 284 44 308 30C326 20 344 20 360 14V132H0Z"
                  fill="url(#atlas-area)"
                />
                <path
                  d="M0 104C24 98 34 92 58 94C82 96 96 80 120 78C144 76 158 86 182 72C206 58 220 62 244 50C268 38 284 44 308 30C326 20 344 20 360 14"
                  fill="none"
                  stroke="#3B4FE0"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="244" cy="50" r="5" fill="#FFFFFF" stroke="#3B4FE0" strokeWidth="3" />
                <g>
                  <rect x="206" y="14" width="82" height="25" rx="6" fill="#0E1424" />
                  <text x="247" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="600">
                    W8: 38,940
                  </text>
                </g>
              </svg>
              <div className="atlas-mock__axis" aria-hidden="true">
                <span>W1</span>
                <span>W4</span>
                <span>W8</span>
                <span>W12</span>
              </div>
            </div>
            <div className="atlas-mock__bars">
              <div className="atlas-mock__panel-head">
                <span>Activation by cohort</span>
              </div>
              <ul>
                {productMock.segments.map((segment) => (
                  <li key={segment.label}>
                    <span className="atlas-mock__bar-label">{segment.label}</span>
                    <span className="atlas-mock__bar-track" aria-hidden="true">
                      <i style={{ width: `${segment.value}%` }} />
                    </span>
                    <span className="atlas-mock__bar-value">{segment.value}%</span>
                  </li>
                ))}
              </ul>
              <div className="atlas-mock__note">
                <span aria-hidden="true">!</span>
                <p>Invited teams activate 1.9 days faster on average.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <figcaption>Sample interface with fictional data, shown for the demo.</figcaption>
    </figure>
  );
}

export default function AtlasPage() {
  useDocumentMeta(
    'Atlas · Showcase demo',
    'Atlas is a fictional product analytics landing page demo with pricing, FAQ and a sample dashboard.'
  );

  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [planNotice, setPlanNotice] = useState<string | null>(null);
  const [ctaNotice, setCtaNotice] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navLinks = [
    { label: 'Product', href: '#atlas-product' },
    { label: 'Features', href: '#atlas-features' },
    { label: 'Customers', href: '#atlas-customers' },
    { label: 'Pricing', href: '#atlas-pricing' },
    { label: 'FAQ', href: '#atlas-faq' },
  ];

  return (
    <div className="demo demo-atlas" id="atlas-top">
      <a className="atlas-skip" href="#atlas-main">
        Skip to content
      </a>

      <header className="atlas-header">
        <div className="atlas-wrap atlas-header__inner">
          <a className="atlas-logo" href="#atlas-top" aria-label="Atlas home">
            <AtlasMark />
            <span>Atlas</span>
          </a>
          <nav className="atlas-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="atlas-header__actions">
            <a className="atlas-btn atlas-btn--primary atlas-btn--small" href="#atlas-pricing">
              Start free trial
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="atlas-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="atlas-mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true" className={menuOpen ? 'is-open' : undefined}>
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav id="atlas-mobile-nav" className="atlas-mobile" aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a className="atlas-btn atlas-btn--primary" href="#atlas-pricing" onClick={() => setMenuOpen(false)}>
              Start free trial
            </a>
          </nav>
        ) : null}
      </header>

      <main id="atlas-main">
        <section className="atlas-hero" aria-labelledby="atlas-title">
          <div className="atlas-hero__glow" aria-hidden="true" />
          <div className="atlas-wrap atlas-hero__inner">
            <div className="atlas-hero__copy">
              <p className="atlas-pill">
                <span aria-hidden="true" /> New: cohort retention view
              </p>
              <h1 id="atlas-title">
                Turn product signals into decisions you can <em>defend</em>.
              </h1>
              <p className="atlas-hero__lede">
                Atlas brings funnels, retention and alerts into one calm workspace, so your team
                spends the meeting deciding what to build next, not rebuilding the numbers.
              </p>
              <div className="atlas-hero__actions">
                <a className="atlas-btn atlas-btn--primary atlas-btn--large" href="#atlas-pricing">
                  Start free trial
                </a>
                <a className="atlas-btn atlas-btn--ghost atlas-btn--large" href="#atlas-product">
                  See the product tour
                </a>
              </div>
              <p className="atlas-hero__fineprint">
                Free for 14 days. No card required. This page is a fictional demo.
              </p>
            </div>
            <div className="atlas-hero__visual" id="atlas-product">
              <ProductMock />
              <div className="atlas-hero__chip atlas-hero__chip--top" aria-hidden="true">
                <span className="atlas-hero__chip-icon">+</span>
                <span>
                  <strong>Retention up</strong>
                  <small>Invited teams cohort</small>
                </span>
              </div>
              <div className="atlas-hero__chip atlas-hero__chip--bottom" aria-hidden="true">
                <span className="atlas-hero__spark">
                  <svg viewBox="0 0 64 24">
                    <path d="M2 19 12 14l9 3 11-9 9 2 10-7 11 3" fill="none" stroke="#3B4FE0" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <strong>Answer ready</strong>
                  <small>6 minutes to first insight</small>
                </span>
              </div>
            </div>
          </div>

          <div className="atlas-wrap atlas-logos">
            <p className="atlas-logos__label">Fictional teams in the Atlas demo universe</p>
            <ul className="atlas-logos__list">
              {customerLogos.map((logo) => (
                <li key={logo.name}>
                  <span className="atlas-logos__badge" aria-hidden="true">
                    {logo.initials}
                  </span>
                  {logo.name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="atlas-section" id="atlas-features" aria-labelledby="atlas-features-title">
          <div className="atlas-wrap">
            <div className="atlas-section__head">
              <p className="atlas-kicker">What Atlas does</p>
              <h2 id="atlas-features-title">One workspace for the questions your team keeps asking.</h2>
              <p className="atlas-section__lede">
                Built around four everyday jobs: finding the drop-off, keeping the cohort honest,
                sharing the board, and hearing about surprises early.
              </p>
            </div>
            <div className="atlas-features">
              {features.map((feature) => (
                <article key={feature.title} className="atlas-feature">
                  <span className="atlas-feature__icon">
                    <FeatureIcon icon={feature.icon} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.copy}</p>
                  <ul className="atlas-feature__tags" aria-label={`${feature.title} capabilities`}>
                    {feature.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="atlas-metrics" aria-labelledby="atlas-metrics-title">
          <div className="atlas-wrap">
            <div className="atlas-metrics__head">
              <h2 id="atlas-metrics-title">Numbers a product team can hold onto.</h2>
              <p>Illustrative figures from the fictional sample workspace. Demo content only.</p>
            </div>
            <dl className="atlas-metrics__grid">
              {metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="atlas-section atlas-pricing" id="atlas-pricing" aria-labelledby="atlas-pricing-title">
          <div className="atlas-wrap">
            <div className="atlas-section__head atlas-section__head--center">
              <p className="atlas-kicker">Pricing</p>
              <h2 id="atlas-pricing-title">Simple plans that grow with your event volume.</h2>
              <p className="atlas-section__lede">
                Every plan includes the full dashboard builder. Prices below are fictional and
                switch for demonstration only.
              </p>
              <div className="atlas-billing" role="group" aria-label="Billing period">
                <button
                  type="button"
                  aria-pressed={billing === 'monthly'}
                  onClick={() => setBilling('monthly')}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  aria-pressed={billing === 'annual'}
                  onClick={() => setBilling('annual')}
                >
                  Annual
                </button>
              </div>
              <p className="atlas-billing__hint" aria-live="polite">
                {billing === 'annual'
                  ? 'Annual billing is selected. Save up to 21% on every plan.'
                  : 'Monthly billing is selected. Switch to annual to see the lower rate.'}
              </p>
            </div>
            <div className="atlas-plans">
              {plans.map((plan) => {
                const price = billing === 'annual' ? plan.annual : plan.monthly;
                return (
                  <article
                    key={plan.id}
                    className={plan.featured ? 'atlas-plan atlas-plan--featured' : 'atlas-plan'}
                    aria-labelledby={`atlas-plan-${plan.id}`}
                  >
                    {plan.featured ? <p className="atlas-plan__flag">Most popular</p> : null}
                    <h3 id={`atlas-plan-${plan.id}`}>{plan.name}</h3>
                    <p className="atlas-plan__blurb">{plan.blurb}</p>
                    <p className="atlas-plan__price">
                      <span className="atlas-plan__amount">{`$${price}`}</span>
                      <span className="atlas-plan__period">
                        per seat / month
                        <span className="atlas-plan__billing">
                          {billing === 'annual' ? 'billed yearly' : 'billed monthly'}
                        </span>
                      </span>
                    </p>
                    <button
                      type="button"
                      className={
                        plan.featured
                          ? 'atlas-btn atlas-btn--primary atlas-btn--block'
                          : 'atlas-btn atlas-btn--ghost atlas-btn--block'
                      }
                      onClick={() =>
                        setPlanNotice(
                          `${plan.name} plan selected. Demo only: sign-up and payments are not connected here.`
                        )
                      }
                    >
                      Choose {plan.name}
                    </button>
                    <ul className="atlas-plan__features">
                      {plan.features.map((item) => (
                        <li key={item}>
                          <svg viewBox="0 0 18 18" aria-hidden="true" focusable="false">
                            <path d="m4 9.5 3.2 3.2L14 5.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
            {planNotice ? (
              <p className="atlas-plan-notice" role="status">
                {planNotice}
              </p>
            ) : null}
          </div>
        </section>

        <section className="atlas-section atlas-stories" id="atlas-customers" aria-labelledby="atlas-stories-title">
          <div className="atlas-wrap">
            <div className="atlas-section__head">
              <p className="atlas-kicker">Customer stories (fictional)</p>
              <h2 id="atlas-stories-title">What teams in the demo universe say.</h2>
            </div>
            <div className="atlas-quotes">
              {testimonials.map((quote) => (
                <figure key={quote.name} className="atlas-quote">
                  <blockquote>
                    <p>{quote.quote}</p>
                  </blockquote>
                  <figcaption>
                    <Photo
                      id={quote.photo}
                      className="atlas-quote__avatar"
                      alt={`Portrait of ${quote.name}`}
                      sizes="2.4rem"
                      loading="lazy"
                    />
                    <span>
                      <strong>{quote.name}</strong>
                      <small>{quote.role}</small>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="atlas-section atlas-faq" id="atlas-faq" aria-labelledby="atlas-faq-title">
          <div className="atlas-wrap atlas-faq__layout">
            <div className="atlas-faq__intro">
              <p className="atlas-kicker">Questions</p>
              <h2 id="atlas-faq-title">Good to know before you dive in.</h2>
              <p>
                Still curious? Atlas is a showcase demo, so the best next step is to explore the
                rest of the studio work.
              </p>
            </div>
            <div className="atlas-faq__list">
              {faqs.map((faq, index) => {
                const open = openFaq === index;
                return (
                  <div key={faq.q} className={open ? 'atlas-faq__item is-open' : 'atlas-faq__item'}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`atlas-faq-panel-${index}`}
                        id={`atlas-faq-button-${index}`}
                        onClick={() => setOpenFaq(open ? null : index)}
                      >
                        <span>{faq.q}</span>
                        <span className="atlas-faq__plus" aria-hidden="true" />
                      </button>
                    </h3>
                    {open ? (
                      <div
                        id={`atlas-faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`atlas-faq-button-${index}`}
                        className="atlas-faq__answer"
                      >
                        <p>{faq.a}</p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="atlas-cta" aria-labelledby="atlas-cta-title">
          <div className="atlas-wrap atlas-cta__inner">
            <div>
              <h2 id="atlas-cta-title">Your next roadmap decision is already in your data.</h2>
              <p>Open a sample workspace and ask it something. No card, no install, no pressure.</p>
            </div>
            <div className="atlas-cta__action">
              <button
                type="button"
                className="atlas-btn atlas-btn--light atlas-btn--large"
                onClick={() =>
                  setCtaNotice('Demo only: sign-up and payments are not connected here.')
                }
              >
                Start free trial
              </button>
              {ctaNotice ? (
                <p className="atlas-cta__notice" role="status">
                  {ctaNotice}
                </p>
              ) : null}
            </div>
          </div>
        </section>
      </main>

      <footer className="atlas-footer">
        <div className="atlas-wrap atlas-footer__grid">
          <div className="atlas-footer__brand">
            <a className="atlas-logo atlas-logo--light" href="#atlas-top" aria-label="Atlas home">
              <AtlasMark />
              <span>Atlas</span>
            </a>
            <p>Product analytics for teams who would rather decide than dig.</p>
            <p className="atlas-footer__note">
              Atlas is a fictional product and this page is a showcase demo. No accounts, payments
              or data collection happen here.
            </p>
          </div>
          <div className="atlas-footer__col">
            <h2>Product</h2>
            <a href="#atlas-features">Features</a>
            <a href="#atlas-product">Dashboard preview</a>
            <a href="#atlas-pricing">Pricing</a>
          </div>
          <div className="atlas-footer__col">
            <h2>Company</h2>
            <a href="#atlas-customers">Customers</a>
            <a href="#atlas-features">Our approach</a>
            <a href="#atlas-faq">FAQ</a>
          </div>
          <div className="atlas-footer__col">
            <h2>Demo</h2>
            <a href="#atlas-top">Back to top</a>
            <a href="#atlas-pricing">Plans</a>
            <a href="#atlas-faq">Support notes</a>
          </div>
        </div>
        <div className="atlas-wrap atlas-footer__base">
          <span>© 2026 Atlas demo</span>
          <span>Made for the studio showcase. Fictional company.</span>
        </div>
      </footer>
    </div>
  );
}
