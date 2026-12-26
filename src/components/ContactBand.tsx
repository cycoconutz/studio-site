import { siteConfig } from '../site.config';

export default function ContactBand() {
  return (
    <section id="contact" className="contact-band" aria-labelledby="contact-title">
      <div className="contact-band__panel">
        <div className="contact-band__glow" aria-hidden="true" />
        <p className="contact-band__meta">
          <span className="contact-band__dot" aria-hidden="true" />
          {siteConfig.availability.status} · {siteConfig.availability.location}
        </p>
        <h2 id="contact-title">Tell me what you need to ship.</h2>
        <p className="contact-band__lede">
          Send a short note about the site, dashboard or feature you have in mind. You will get
          questions, a clear scope and a next step.
        </p>
        <div className="contact-band__actions">
          <a
            className="button button--accent button--large contact-band__cta"
            href={`mailto:${siteConfig.contact.email}`}
          >
            {siteConfig.contact.ctaLabel}
          </a>
          <a className="contact-band__email" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
        </div>
        <p className="contact-band__note">
          Placeholder address until the owner updates src/site.config.ts.
        </p>
      </div>
    </section>
  );
}
