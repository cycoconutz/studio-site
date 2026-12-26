import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderAt } from '../test/renderApp';

describe('Home page', () => {
  it('renders one H1 with the pinned text and all section anchors', () => {
    const { container } = renderAt('/');
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0].textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Full-stack development, designed like engineering.'
    );
    for (const id of ['main', 'services', 'work', 'process', 'about', 'contact']) {
      expect(container.querySelector(`#${id}`)).not.toBeNull();
    }
    expect(screen.getByRole('region', { name: 'Live demo showcase' })).toBeInTheDocument();
    expect(container.querySelector('.drafting-overlay')).toBeNull();
  });

  it('puts the live work shelf directly after the hero', () => {
    const { container } = renderAt('/');
    const sections = Array.from(container.querySelectorAll('main > section')).map(
      (section) => section.id || section.className
    );
    expect(sections.slice(0, 2)).toEqual(['hero', 'work']);
  });

  it('updates the document title and meta description', () => {
    renderAt('/');
    expect(document.title).toBe('Full-stack development, designed like engineering');
    const meta = document.querySelector('meta[name="description"]');
    expect(meta?.getAttribute('content')).toContain('Independent full-stack developer');
  });

  it('emits ProfessionalService structured data', () => {
    const { container } = renderAt('/');
    const script = container.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    const data = JSON.parse(script?.textContent ?? '{}');
    expect(data['@type']).toBe('ProfessionalService');
  });
});
