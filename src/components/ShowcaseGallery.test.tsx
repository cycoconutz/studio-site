import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ShowcaseGallery from './ShowcaseGallery';
import { demos } from '../demo-registry';

function renderGallery() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <ShowcaseGallery />
    </MemoryRouter>
  );
}

describe('ShowcaseGallery', () => {
  it('renders one link per demo to its route', () => {
    renderGallery();
    const links = screen
      .getAllByRole('link')
      .filter((link) => (link.getAttribute('href') ?? '').startsWith('/work/'));
    expect(links).toHaveLength(8);
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      demos.map((demo) => `/work/${demo.slug}`)
    );
  });

  it('renders eight lazy live previews with the preview flag', () => {
    const { container } = renderGallery();
    const articles = container.querySelectorAll('article.plate');
    expect(articles).toHaveLength(8);
    const iframes = container.querySelectorAll('iframe');
    expect(iframes).toHaveLength(8);
    iframes.forEach((iframe, index) => {
      expect(iframe.getAttribute('src')).toContain(`/work/${demos[index].slug}?preview=1`);
      expect(iframe).toHaveAttribute('loading', 'lazy');
      expect(iframe).toHaveAttribute('tabindex', '-1');
      expect(iframe).toHaveAttribute('aria-hidden', 'true');
    });
  });

  it('shows demo names, services and taglines', () => {
    renderGallery();
    for (const demo of demos) {
      expect(screen.getByRole('heading', { level: 3, name: demo.name })).toBeInTheDocument();
      expect(screen.getByText(demo.tagline)).toBeInTheDocument();
      expect(screen.getAllByText(demo.service).length).toBeGreaterThan(0);
    }
  });

  it('presents the demos as a labelled carousel shelf with dots', () => {
    renderGallery();
    const shelf = screen.getByRole('region', { name: 'Live demo showcase' });
    expect(shelf).toHaveAttribute('aria-roledescription', 'carousel');
    const dots = screen.getByRole('group', { name: 'Choose a demo' });
    const buttons = Array.from(dots.querySelectorAll('button'));
    expect(buttons).toHaveLength(8);
    expect(screen.getByRole('button', { name: 'Show Atlas' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('button', { name: 'Show Tempo' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('button', { name: 'Previous demo' })).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByRole('button', { name: 'Next demo' })).toHaveAttribute('aria-disabled', 'false');
  });

  it('moves between demos with the arrow buttons and dots', async () => {
    const user = userEvent.setup();
    renderGallery();
    const next = screen.getByRole('button', { name: 'Next demo' });
    const previous = screen.getByRole('button', { name: 'Previous demo' });

    await user.click(next);
    expect(screen.getByRole('button', { name: 'Show Pulse' })).toHaveAttribute('aria-current', 'true');
    expect(previous).toHaveAttribute('aria-disabled', 'false');
    expect(screen.getByText('Pulse, 2 of 8')).toBeInTheDocument();

    await user.click(previous);
    expect(screen.getByRole('button', { name: 'Show Atlas' })).toHaveAttribute('aria-current', 'true');

    await user.click(screen.getByRole('button', { name: 'Show Tempo' }));
    expect(screen.getByRole('button', { name: 'Show Tempo' })).toHaveAttribute('aria-current', 'true');
    expect(next).toHaveAttribute('aria-disabled', 'true');
    expect(screen.getByText('Tempo, 8 of 8')).toBeInTheDocument();

    // At the end, Next is inert rather than wrapping around.
    await user.click(next);
    expect(screen.getByText('Tempo, 8 of 8')).toBeInTheDocument();
  });

  it('moves with arrow keys from inside the shelf and follows focus to a card', async () => {
    renderGallery();
    const shelf = screen.getByRole('region', { name: 'Live demo showcase' });
    fireEvent.keyDown(shelf, { key: 'ArrowRight' });
    expect(screen.getByText('Pulse, 2 of 8')).toBeInTheDocument();
    fireEvent.keyDown(shelf, { key: 'End' });
    expect(screen.getByText('Tempo, 8 of 8')).toBeInTheDocument();
    fireEvent.keyDown(shelf, { key: 'Home' });
    expect(screen.getByText('Atlas, 1 of 8')).toBeInTheDocument();
    fireEvent.keyDown(shelf, { key: 'ArrowLeft' });
    expect(screen.getByText('Atlas, 1 of 8')).toBeInTheDocument();

    const link = screen.getByRole('link', { name: 'Open live demo: Mono' });
    fireEvent.focus(link);
    expect(screen.getByText('Mono, 5 of 8')).toBeInTheDocument();
  });

  it('tracks a pointer drag and releases without errors or navigation', () => {
    renderGallery();
    const shelf = screen.getByRole('region', { name: 'Live demo showcase' });
    expect(shelf).toHaveAttribute('data-dragging', 'false');
    fireEvent.pointerDown(shelf, { pointerId: 1, pointerType: 'mouse', button: 0, clientX: 500 });
    fireEvent.pointerMove(shelf, { pointerId: 1, pointerType: 'mouse', clientX: 420 });
    expect(shelf).toHaveAttribute('data-dragging', 'true');
    fireEvent.pointerUp(shelf, { pointerId: 1, pointerType: 'mouse', clientX: 420 });
    expect(shelf).toHaveAttribute('data-dragging', 'false');
    expect(screen.getByText('Atlas, 1 of 8')).toBeInTheDocument();
  });
});
