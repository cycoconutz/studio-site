import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { renderAt } from '../test/renderApp';

const DEMO_TIMEOUT = { timeout: 5000 };

describe('Demo routes', () => {
  it('renders a demo inside the showcase bar with adjacent links', async () => {
    renderAt('/work/pulse');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Pulse' }, DEMO_TIMEOUT)
    ).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Showcase demo navigation' });
    expect(nav).toHaveTextContent('Showcase demo');
    expect(nav).toHaveTextContent('Pulse');

    const allDemos = screen.getByRole('link', { name: 'All demos' });
    expect(allDemos.getAttribute('href')).toMatch(/#work$/);
    expect(screen.getByRole('link', { name: 'Previous: Atlas' })).toHaveAttribute(
      'href',
      '/work/atlas'
    );
    expect(screen.getByRole('link', { name: 'Next: North Supply' })).toHaveAttribute(
      'href',
      '/work/north-supply'
    );
    expect(document.title).toBe('Pulse · Showcase demo');
  });

  it('omits the showcase bar in preview mode', async () => {
    const { container } = renderAt('/work/atlas?preview=1');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /Turn product signals/ },
        DEMO_TIMEOUT
      )
    ).toBeInTheDocument();
    expect(container.querySelector('.demo-atlas')).toBeInTheDocument();
    expect(
      screen.queryByRole('navigation', { name: 'Showcase demo navigation' })
    ).not.toBeInTheDocument();
  });

  it('omits previous at the first demo and next at the last demo', async () => {
    const first = renderAt('/work/atlas');
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /Turn product signals/ },
        DEMO_TIMEOUT
      )
    ).toBeInTheDocument();
    expect(first.container.querySelector('.demo-atlas')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^Previous:/ })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Next: Pulse' })).toBeInTheDocument();
    first.unmount();

    const last = renderAt('/work/tempo');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Tempo' }, DEMO_TIMEOUT)
    ).toBeInTheDocument();
    expect(last.container.querySelector('.demo-tempo')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^Next:/ })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Previous: Fieldnote' })).toBeInTheDocument();
  });

  it('renders the not found page for an unknown demo slug', async () => {
    renderAt('/work/unknown');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Page not found' }, DEMO_TIMEOUT)
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('navigation', { name: 'Showcase demo navigation' })
    ).not.toBeInTheDocument();
  });
});
