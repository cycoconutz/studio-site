import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../site.config';
import { basePath } from '../lib/base';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { hash: 'services', label: 'Services' },
  { hash: 'work', label: 'Work' },
  { hash: 'process', label: 'Process' },
  { hash: 'about', label: 'About' },
] as const;

export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      className="brand__mark"
      viewBox="0 0 28 28"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="26" height="26" rx="8.5" fill="var(--color-accent)" />
      <circle cx="14" cy="14" r="6.4" fill="none" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="14" cy="14" r="2.3" fill="#FFFFFF" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const isHome = location.pathname === '/' || location.pathname === '';
  const displayName = siteConfig.brand.name || siteConfig.brand.descriptor;

  const anchorHref = (hash: string) => (isHome ? `#${hash}` : `${basePath()}#${hash}`);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Content scrolling under the floating bar earns it a deeper shadow; the bar itself never turns opaque.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const renderLinks = (onNavigate?: () => void) => (
    <ul className="site-nav__list">
      {navItems.map((item) => (
        <li key={item.hash}>
          <a href={anchorHref(item.hash)} onClick={onNavigate}>
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <header className="site-header" data-scrolled={scrolled ? 'true' : 'false'}>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <div className="site-header__inner">
        <div className="site-header__bar">
          <Link to="/" className="brand" aria-label={`${siteConfig.brand.markLabel}: ${displayName}`}>
            <BrandMark />
            <span className="brand__name">{displayName}</span>
          </Link>

          <nav className="site-nav site-nav--desktop" aria-label="Primary">
            {renderLinks()}
          </nav>

          <div className="site-header__tools">
            <ThemeToggle />
            <a
              className="button button--accent button--small site-nav__cta site-nav__cta--desktop"
              href={anchorHref('contact')}
            >
              {siteConfig.contact.ctaLabel}
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="site-menu-button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false">
                {open ? (
                  <path
                    d="M5 5l10 10M15 5 5 15"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M3.5 6h13M3.5 10h13M3.5 14h13"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        <nav
          id="site-menu"
          className="site-nav site-nav--mobile"
          aria-label="Mobile"
          data-open={open ? 'true' : 'false'}
        >
          {renderLinks(() => setOpen(false))}
          <a
            className="button button--accent site-nav__cta"
            href={anchorHref('contact')}
            onClick={() => setOpen(false)}
          >
            {siteConfig.contact.ctaLabel}
          </a>
        </nav>
      </div>
    </header>
  );
}
