import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ContactBand from './ContactBand';
import { siteConfig } from '../site.config';

describe('ContactBand', () => {
  it('builds the mailto links from site config', () => {
    render(<ContactBand />);
    const mailtoHref = `mailto:${siteConfig.contact.email}`;
    const links = screen.getAllByRole('link');
    const mailtos = links.filter((link) => link.getAttribute('href') === mailtoHref);
    expect(mailtos.length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('link', { name: siteConfig.contact.ctaLabel })).toHaveAttribute(
      'href',
      mailtoHref
    );
    expect(screen.getByRole('link', { name: siteConfig.contact.email })).toBeInTheDocument();
  });
});
