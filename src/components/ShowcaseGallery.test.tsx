import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useParams } from 'react-router-dom';
import ShowcaseGallery from './ShowcaseGallery';
import { demos } from '../demo-registry';

// jsdom ships no PointerEvent, so pointer coordinates and ids would be dropped
// and drag tests would pass on NaN deltas. Back it with MouseEvent.
class TestPointerEvent extends MouseEvent {
  readonly pointerId: number;
  readonly pointerType: string;
  readonly isPrimary: boolean;

  constructor(type: string, init: PointerEventInit = {}) {
    super(type, init);
    this.pointerId = init.pointerId ?? 0;
    this.pointerType = init.pointerType ?? 'mouse';
    this.isPrimary = init.isPrimary ?? true;
  }
}

if (typeof window.PointerEvent === 'undefined') {
  Object.defineProperty(window, 'PointerEvent', {
    value: TestPointerEvent,
    writable: true,
    configurable: true,
  });
  Object.defineProperty(globalThis, 'PointerEvent', {
    value: TestPointerEvent,
    writable: true,
    configurable: true,
  });
}

function RouteProbe() {
  const { slug } = useParams();
  return <p>Demo page: {slug}</p>;
}

function renderGalleryWithRoutes() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={<ShowcaseGallery />} />
        <Route path="/work/:slug" element={<RouteProbe />} />
      </Routes>
    </MemoryRouter>
  );
}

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

  it('does not capture a plain press on a demo link, so the click navigates', () => {
    renderGalleryWithRoutes();
    const shelf = screen.getByRole('region', { name: 'Live demo showcase' });
    const link = screen.getByRole('link', { name: 'Open live demo: Atlas' });
    const capture = vi.fn();
    const release = vi.fn();
    Object.assign(shelf, {
      setPointerCapture: capture,
      releasePointerCapture: release,
      hasPointerCapture: vi.fn(() => false),
    });

    fireEvent.pointerDown(link, { pointerId: 9, pointerType: 'mouse', button: 0, clientX: 119, clientY: 518 });
    expect(capture).not.toHaveBeenCalled();
    fireEvent.pointerUp(link, { pointerId: 9, pointerType: 'mouse', button: 0, clientX: 119, clientY: 518 });
    expect(capture).not.toHaveBeenCalled();
    expect(release).not.toHaveBeenCalled();
    expect(screen.getByRole('link', { name: 'Open live demo: Atlas' })).toBeInTheDocument();

    fireEvent.click(link, { button: 0 });
    expect(screen.getByText('Demo page: atlas')).toBeInTheDocument();
  });

  it('captures the pointer only once a press on a link becomes a real drag', async () => {
    renderGalleryWithRoutes();
    const shelf = screen.getByRole('region', { name: 'Live demo showcase' });
    const link = screen.getByRole('link', { name: 'Open live demo: Pulse' });
    const capture = vi.fn();
    const release = vi.fn();
    let captured = false;
    capture.mockImplementation(() => {
      captured = true;
    });
    release.mockImplementation(() => {
      captured = false;
    });
    Object.assign(shelf, {
      setPointerCapture: capture,
      releasePointerCapture: release,
      hasPointerCapture: vi.fn(() => captured),
    });

    fireEvent.pointerDown(link, { pointerId: 4, pointerType: 'mouse', button: 0, clientX: 500, clientY: 400 });
    expect(capture).not.toHaveBeenCalled();
    fireEvent.pointerMove(link, { pointerId: 4, pointerType: 'mouse', clientX: 497, clientY: 400 });
    expect(capture).not.toHaveBeenCalled();
    expect(shelf).toHaveAttribute('data-dragging', 'false');

    fireEvent.pointerMove(link, { pointerId: 4, pointerType: 'mouse', clientX: 460, clientY: 400 });
    expect(capture).toHaveBeenCalledTimes(1);
    expect(capture).toHaveBeenCalledWith(4);
    expect(shelf).toHaveAttribute('data-dragging', 'true');

    fireEvent.pointerUp(link, { pointerId: 4, pointerType: 'mouse', clientX: 460, clientY: 400 });
    expect(release).toHaveBeenCalledTimes(1);
    expect(shelf).toHaveAttribute('data-dragging', 'false');

    // The trailing click from the drag release is suppressed, then links work again.
    fireEvent.click(link, { button: 0 });
    expect(screen.queryByText('Demo page: pulse')).not.toBeInTheDocument();
    await new Promise((resolve) => setTimeout(resolve, 0));
    fireEvent.click(link, { button: 0 });
    expect(screen.getByText('Demo page: pulse')).toBeInTheDocument();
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
