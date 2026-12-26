import { siteConfig } from '../site.config';

const facts = [
  '8 live demos',
  'Static and fast by default',
  'Responsive from 360px',
  'Light and dark themes',
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__ambient" aria-hidden="true" />
      <div className="hero__inner">
        <p className="hero__eyebrow">
          <span className="hero__dot" aria-hidden="true" />
          <span className="hero__role">{siteConfig.brand.descriptor}</span>
          <span className="hero__sep" aria-hidden="true">
            ·
          </span>
          <span className="hero__avail">{siteConfig.availability.status}</span>
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="hero__title-line">Full-stack development,</span>{' '}
          <span className="hero__title-line hero__title-accent">designed like engineering.</span>
        </h1>

        <p className="hero__sub">
          Web design, website builds, dashboards, SEO and AI integration from one developer. The
          eight live demos below are working sites you can open and use, not screenshots.
        </p>

        <div className="hero__actions">
          <a className="button button--accent button--large" href="#contact">
            {siteConfig.contact.ctaLabel}
          </a>
          <a className="button button--text button--large" href="#work">
            See the work
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
              <path
                d="M6 3.5 10.5 8 6 12.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <ul className="hero__facts" aria-label="Build facts">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
