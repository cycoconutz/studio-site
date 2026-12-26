import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Hero from './Hero';
import { siteConfig } from '../site.config';

describe('Hero', () => {
  it('renders the pinned headline as the only H1', () => {
    render(<Hero />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Full-stack development, designed like engineering.'
    );
  });

  it('renders both calls to action and true build facts', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: 'Start a project' })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: 'See the work' })).toHaveAttribute('href', '#work');
    for (const fact of [
      'Static and fast by default',
      'Responsive from 360px',
      'Light and dark themes',
      '8 live demos',
    ]) {
      expect(screen.getAllByText(fact).length).toBeGreaterThan(0);
    }
  });

  it('reads the descriptor and availability from site config', () => {
    render(<Hero />);
    expect(screen.getByText(siteConfig.brand.descriptor)).toBeInTheDocument();
    expect(screen.getByText(siteConfig.availability.status)).toBeInTheDocument();
  });
});
