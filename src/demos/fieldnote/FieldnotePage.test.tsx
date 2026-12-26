import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import FieldnotePage from './FieldnotePage';

async function openFeaturedGuide(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: /Read the featured guide/i }));
}

describe('Fieldnote demo', () => {
  it('sets the pinned document title and renders the hub with the featured guide', () => {
    render(<FieldnotePage />);
    expect(document.title).toBe('Fieldnote · Showcase demo');
    expect(document.querySelector('.demo.demo-fieldnote')).not.toBeNull();
    expect(
      screen.getByRole('heading', { level: 1, name: /Home energy advice, read slowly/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Read the featured guide/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Solar panels, explained without the jargon')).toBeInTheDocument();
  });

  it('renders the featured photo and five article photos with matching alt text', () => {
    render(<FieldnotePage />);

    const featured = screen.getByRole('img', {
      name: /Solar panels on the roof of a brick house in warm low sun/i,
    });
    expect(featured.getAttribute('src')).toContain('photos/fieldnote/featured.webp');
    expect(featured).toHaveClass('fn-photo');

    const cards = Array.from(document.querySelectorAll('.fn-card'));
    expect(cards).toHaveLength(5);

    const expectedSources = [
      'article-solar.webp',
      'article-heating.webp',
      'article-insulation.webp',
      'article-windows.webp',
      'article-radiator.webp',
    ];

    cards.forEach((card, index) => {
      const image = card.querySelector('.fn-card__art img');
      expect(image).not.toBeNull();
      expect(image?.getAttribute('src')).toContain(`photos/fieldnote/${expectedSources[index]}`);
      expect(image?.getAttribute('alt')?.trim().length).toBeGreaterThan(10);
      expect(image).toHaveClass('fn-photo');
    });
  });

  it('opens the featured guide with its H1, hero photo, TOC links, progress bar and JSON-LD', async () => {
    const user = userEvent.setup();
    render(<FieldnotePage />);
    await openFeaturedGuide(user);

    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('Solar panels, explained without the jargon');

    const hero = document.querySelector('.fn-article__art img');
    expect(hero).not.toBeNull();
    expect(hero?.getAttribute('src')).toContain('photos/fieldnote/featured.webp');
    expect(hero?.getAttribute('alt')).toMatch(/Solar panels on the roof of a brick house/i);

    const toc = screen.getByRole('navigation', { name: 'Table of contents' });
    expect(
      within(toc).getByRole('link', { name: 'Why rooftop solar is having a moment' })
    ).toHaveAttribute('href', '#why-solar');
    expect(within(toc).getByRole('link', { name: /Cost and savings/i })).toHaveAttribute(
      'href',
      '#cost-and-savings'
    );

    const script = document.querySelector('script[type="application/ld+json"]');
    expect(script).not.toBeNull();
    const json = JSON.parse(script?.textContent ?? '{}') as Record<string, unknown>;
    expect(JSON.stringify(json)).toContain('Solar panels, explained without the jargon');
    expect(JSON.stringify(json)).toContain('FAQPage');
    expect(JSON.stringify(json)).toContain('"articleSection":"Solar"');

    expect(
      screen.getByRole('progressbar', { name: /Reading progress/i })
    ).toBeInTheDocument();
  });

  it('filters guide cards with a topic chip and updates the pressed state', async () => {
    const user = userEvent.setup();
    render(<FieldnotePage />);

    const chip = screen.getByRole('button', { name: 'Insulation' });
    await user.click(chip);

    expect(chip).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByText('Solar panels, explained without the jargon')).not.toBeInTheDocument();
    expect(
      screen.getByText('Glazing and insulation: how much glass is too much?')
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Heating controls: switches, thermostats and timers')
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Solar beyond the roof: a hillside array, explained')
    ).not.toBeInTheDocument();
  });

  it('searches guides by keyword and shows a readable empty state for no matches', async () => {
    const user = userEvent.setup();
    render(<FieldnotePage />);

    const search = screen.getByRole('searchbox', { name: /Search guides/i });
    await user.type(search, 'fireplace');
    expect(
      screen.getByText('Wood burners and fireplaces: warm, but are they efficient?')
    ).toBeInTheDocument();
    expect(screen.queryByText('Solar panels, explained without the jargon')).not.toBeInTheDocument();

    await user.clear(search);
    await user.type(search, 'zzzz quantum penguins');
    expect(screen.getByText(/No guides match/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Clear filters/i }));
    expect(search).toHaveValue('');
    expect(screen.getByText('Solar panels, explained without the jargon')).toBeInTheDocument();
  });

  it('toggles the SEO panel to reveal meta title, description and canonical URL', async () => {
    const user = userEvent.setup();
    render(<FieldnotePage />);
    await openFeaturedGuide(user);

    const toggle = screen.getByRole('button', { name: /SEO under the hood/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByLabelText('Meta title')).not.toBeInTheDocument();

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByLabelText('Meta title')).toHaveTextContent(
      'Solar panels, explained without the jargon | Fieldnote'
    );
    expect(screen.getByLabelText('Meta description')).toHaveTextContent(
      /plain-language guide to how rooftop solar panels/
    );
    expect(screen.getByLabelText('Canonical URL')).toHaveTextContent(
      'https://fieldnote.example/guides/solar-panels'
    );
    expect(screen.getByText(/Open Graph preview/i)).toBeInTheDocument();
    const ogImage = document.querySelector('.fn-og__image img');
    expect(ogImage?.getAttribute('src')).toContain('photos/fieldnote/featured.webp');
    expect(ogImage?.getAttribute('alt')).toBe('');
    expect(screen.getByLabelText('JSON-LD snippet')).toBeInTheDocument();
  });

  it('opens and closes an FAQ answer with aria-expanded', async () => {
    const user = userEvent.setup();
    render(<FieldnotePage />);
    await openFeaturedGuide(user);

    const question = screen.getByRole('button', { name: /Do solar panels work on cloudy days/i });
    expect(question).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(/Yes, at a lower output/i)).not.toBeInTheDocument();

    await user.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/Yes, at a lower output/i)).toBeVisible();

    await user.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'false');
  });

  it('updates the active TOC link on click and returns to the hub with the back control', async () => {
    const user = userEvent.setup();
    render(<FieldnotePage />);
    await openFeaturedGuide(user);

    const toc = screen.getByRole('navigation', { name: 'Table of contents' });
    const costLink = within(toc).getByRole('link', { name: /Cost and savings/i });
    await user.click(costLink);
    expect(costLink).toHaveAttribute('aria-current', 'location');

    await user.click(screen.getByRole('button', { name: /Back to all guides/i }));

    expect(
      screen.getByRole('heading', { level: 1, name: /Home energy advice, read slowly/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Read the featured guide/i })
    ).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Table of contents' })).not.toBeInTheDocument();
  });
});
