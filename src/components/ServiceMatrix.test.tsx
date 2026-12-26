import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import ServiceMatrix from './ServiceMatrix';

const titles = [
  'Web design',
  'Website builds',
  'Dashboards and internal tools',
  'SEO optimization',
  'AI integration',
  'Care and growth',
];

describe('ServiceMatrix', () => {
  it('renders the six pinned services with capability tags', () => {
    const { container } = render(<ServiceMatrix />);
    for (const title of titles) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
    }
    expect(container.querySelectorAll('.service-cell')).toHaveLength(6);
    const lists = container.querySelectorAll('.service-tags');
    expect(lists).toHaveLength(6);
    lists.forEach((list) => {
      expect(list.querySelectorAll('li').length).toBeGreaterThanOrEqual(3);
      expect(list.querySelectorAll('li').length).toBeLessThanOrEqual(4);
    });
  });
});
