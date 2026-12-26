import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from './Footer';
import { siteConfig } from '../site.config';

function renderFooter(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Footer />
    </MemoryRouter>
  );
}

describe('Footer', () => {
  it('renders a mailto link from config and hides socials with empty URLs', () => {
    renderFooter();
    const mailto = screen
      .getAllByRole('link')
      .find((link) => link.getAttribute('href') === `mailto:${siteConfig.contact.email}`);
    expect(mailto).toBeDefined();
    expect(mailto).toHaveTextContent(siteConfig.contact.email);
    expect(screen.queryByText('GitHub')).not.toBeInTheDocument();
    expect(screen.queryByText('LinkedIn')).not.toBeInTheDocument();

    const external = screen
      .getAllByRole('link')
      .filter((link) => {
        const href = link.getAttribute('href') ?? '';
        return href.startsWith('http') || link.getAttribute('target') === '_blank';
      });
    expect(external).toHaveLength(0);
  });

  it('points to base-aware home anchors from a non-home route', () => {
    renderFooter('/nope');
    const services = screen.getByRole('link', { name: 'Services' });
    expect(services.getAttribute('href')).toBe('/#services');
  });

  it('shows availability and location from config', () => {
    renderFooter();
    expect(screen.getByText('Available for new projects')).toBeInTheDocument();
    expect(screen.getByText('Remote, worldwide')).toBeInTheDocument();
  });
});
