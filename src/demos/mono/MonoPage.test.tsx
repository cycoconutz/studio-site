import { render, screen, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import MonoPage from './MonoPage';
import { projects } from './data';

function renderPage() {
  return render(<MonoPage />);
}

function projectList() {
  return within(screen.getByRole('list', { name: 'Selected work' }));
}

function previewPane() {
  return screen.getByRole('complementary', { name: 'Project preview' });
}

describe('Mono demo', () => {
  it('sets the pinned document title', () => {
    renderPage();
    expect(document.title).toBe('Mono · Showcase demo');
  });

  it('renders six projects and a contact link', () => {
    renderPage();
    expect(projects).toHaveLength(6);
    expect(projectList().getAllByRole('button')).toHaveLength(6);
    expect(screen.getByText('Showing 6 of 6 projects')).toBeInTheDocument();

    const link = screen.getByRole('link', { name: 'studio@mono.demo' });
    expect(link).toHaveAttribute('href', 'mailto:studio@mono.demo');
  });

  it('narrows the list and updates the count when a category filter is chosen', async () => {
    const user = userEvent.setup();
    renderPage();

    const digital = screen.getByRole('button', { name: 'Digital' });
    await user.click(digital);

    expect(digital).toHaveAttribute('aria-pressed', 'true');
    const digitalProjects = projects.filter((p) => p.category === 'Digital');
    expect(projectList().getAllByRole('button')).toHaveLength(digitalProjects.length);
    expect(screen.getByText(`Showing ${digitalProjects.length} of 6 projects`)).toBeInTheDocument();

    const editorial = screen.getByRole('button', { name: 'Editorial' });
    await user.click(editorial);
    expect(screen.getByText('Showing 2 of 6 projects')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(projectList().getAllByRole('button')).toHaveLength(6);
    expect(screen.getByText('Showing 6 of 6 projects')).toBeInTheDocument();
  });

  it('updates the preview heading when a project gains keyboard focus', () => {
    renderPage();
    const preview = previewPane();
    expect(within(preview).getByRole('heading', { level: 3 })).toHaveTextContent(projects[0].name);

    const target = projectList().getByRole('button', { name: /Northline Archive/ });
    fireEvent.focus(target);

    expect(within(preview).getByRole('heading', { level: 3 })).toHaveTextContent('Northline Archive');
  });

  it('updates the preview heading on mouse enter', () => {
    renderPage();
    const preview = previewPane();

    const target = projectList().getByRole('button', { name: /Kestrel Coffee/ });
    fireEvent.mouseEnter(target);

    expect(within(preview).getByRole('heading', { level: 3 })).toHaveTextContent('Kestrel Coffee');
  });

  it('swaps the preview photo on keyboard focus and hover', () => {
    renderPage();
    const preview = previewPane();

    const initial = within(preview).getByRole('img', { name: /Halden Botanics/i });
    expect(initial.getAttribute('src')).toContain('photos/mono/project-6.webp');
    expect(initial).toHaveClass('mono-photo');
    expect(initial).toHaveAttribute('loading', 'eager');
    expect(initial).toHaveAttribute('fetchpriority', 'high');

    fireEvent.focus(projectList().getByRole('button', { name: /Northline Archive/ }));
    const focused = within(preview).getByRole('img', {
      name: /Northline Archive: Low-angle view of city skyscrapers/i,
    });
    expect(focused.getAttribute('src')).toContain('photos/mono/project-1.webp');
    expect(focused).toHaveAttribute('loading', 'lazy');

    fireEvent.mouseEnter(projectList().getByRole('button', { name: /Forma Sound/ }));
    const hovered = within(preview).getByRole('img', {
      name: /Forma Sound: Abstract black and white curved slats/i,
    });
    expect(hovered.getAttribute('src')).toContain('photos/mono/project-2.webp');
  });

  it('maps all six projects to distinct photos and swaps the preview to each one', () => {
    renderPage();
    const preview = previewPane();
    const photoIds = projects.map((project) => project.photo.id);
    expect(new Set(photoIds).size).toBe(6);

    for (const project of projects) {
      fireEvent.focus(projectList().getByRole('button', { name: new RegExp(project.name) }));
      const image = within(preview).getByRole('img', { name: new RegExp(project.name) });
      expect(image.getAttribute('src')).toContain(`photos/${project.photo.id}.webp`);
      expect(image.getAttribute('alt')).toBe(`${project.name}: ${project.photo.alt}`);
    }
  });

  it('renders the case study photos and the studio portrait with alt text', () => {
    renderPage();
    const casePhotos = document.querySelectorAll('.mono-case-art img');
    expect(casePhotos).toHaveLength(3);
    expect(casePhotos[0].getAttribute('alt')).toContain('A seed library that reads like a field guide');
    expect(casePhotos[0].getAttribute('src')).toContain('photos/mono/project-6.webp');
    expect(casePhotos[1].getAttribute('src')).toContain('photos/mono/project-2.webp');
    expect(casePhotos[2].getAttribute('src')).toContain('photos/mono/project-3.webp');

    const studio = screen.getByRole('img', {
      name: /Mono studio loft with floor-to-ceiling windows/i,
    });
    expect(studio.getAttribute('src')).toContain('photos/mono/studio.webp');
  });

  it('keeps the preview within the filtered category', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: 'Identity' }));
    const preview = previewPane();
    const heading = within(preview).getByRole('heading', { level: 3 }).textContent ?? '';
    const identityNames = projects.filter((p) => p.category === 'Identity').map((p) => p.name);
    expect(identityNames.some((name) => heading.includes(name))).toBe(true);
  });

  it('scrolls to a section through in-page nav links and honors reduced motion', async () => {
    const user = userEvent.setup();
    const scrollSpy = vi.fn();
    Element.prototype.scrollIntoView = scrollSpy;

    renderPage();
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    await user.click(within(nav).getByRole('link', { name: 'About' }));

    expect(scrollSpy).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
    scrollSpy.mockRestore();
  });

  it('uses instant anchor scrolling when reduced motion is requested', async () => {
    const user = userEvent.setup();
    const scrollSpy = vi.fn();
    Element.prototype.scrollIntoView = scrollSpy;
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = ((query: string) => ({
      ...originalMatchMedia(query),
      matches: query.includes('prefers-reduced-motion'),
    })) as typeof window.matchMedia;

    try {
      renderPage();
      const nav = screen.getByRole('navigation', { name: 'Primary' });
      await user.click(within(nav).getByRole('link', { name: 'Contact' }));
      expect(scrollSpy).toHaveBeenCalledWith({ behavior: 'auto', block: 'start' });
    } finally {
      window.matchMedia = originalMatchMedia;
      scrollSpy.mockRestore();
    }
  });
});
