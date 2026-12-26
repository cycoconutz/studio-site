import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../site.config';
import { basePath } from '../lib/base';
import { BrandMark } from './Header';

const footerItems = [
  { hash: 'services', label: 'Services' },
  { hash: 'work', label: 'Work' },
  { hash: 'process', label: 'Process' },
  { hash: 'about', label: 'About' },
  { hash: 'contact', label: 'Contact' },
] as const;

export default function Footer() {
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '';
  const displayName = siteConfig.brand.name || siteConfig.brand.descriptor;
  const socials = siteConfig.contact.socials.filter((social) => social.url.trim() !== '');
  const anchorHref = (hash: string) => (isHome ? `#${hash}` : `${basePath()}#${hash}`);

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__id">
          <Link
            to="/"
            className="brand brand--footer"
            aria-label={`${siteConfig.brand.markLabel}: ${displayName}`}
          >
            <BrandMark size={24} />
            <span className="brand__name">{displayName}</span>
          </Link>
          <p className="site-footer__status">{siteConfig.availability.status}</p>
          <p className="site-footer__location">{siteConfig.availability.location}</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <p className="site-footer__heading">Index</p>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            {footerItems.map((item) => (
              <li key={item.hash}>
                <a href={anchorHref(item.hash)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__contact">
          <p className="site-footer__heading">Contact</p>
          <p>
            <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>
          </p>
          {socials.length > 0 && (
            <ul className="site-footer__socials">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="site-footer__base">
        <p>Placeholder identity and contact values live in src/site.config.ts.</p>
        <p>Static site. React, TypeScript and self-hosted type. No external requests at runtime.</p>
      </div>
    </footer>
  );
}
