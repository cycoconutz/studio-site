import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AtlasPage from './AtlasPage';

describe('Atlas demo', () => {
  it('sets the document title', () => {
    render(<AtlasPage />);
    expect(document.title).toBe('Atlas · Showcase demo');
  });

  it('shows monthly prices first and updates all three prices and the note on annual billing', async () => {
    const user = userEvent.setup();
    render(<AtlasPage />);

    expect(screen.getByRole('button', { name: 'Monthly' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('$19')).toBeInTheDocument();
    expect(screen.getByText('$49')).toBeInTheDocument();
    expect(screen.getByText('$99')).toBeInTheDocument();
    expect(screen.queryByText('billed yearly')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Annual' }));

    expect(screen.getByRole('button', { name: 'Annual' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('$15')).toBeInTheDocument();
    expect(screen.getByText('$39')).toBeInTheDocument();
    expect(screen.getByText('$79')).toBeInTheDocument();
    expect(screen.queryByText('$19')).not.toBeInTheDocument();
    expect(screen.getAllByText(/billed yearly/i).length).toBeGreaterThan(0);
  });

  it('shows a matched portrait for each testimonial', () => {
    render(<AtlasPage />);

    const nadia = screen.getByAltText('Portrait of Nadia Okafor');
    expect(nadia).toHaveAttribute('src', expect.stringContaining('photos/atlas/nadia.webp'));
    expect(nadia).toHaveAttribute('width', '240');

    const tomas = screen.getByAltText('Portrait of Tomas Lindqvist');
    expect(tomas).toHaveAttribute('src', expect.stringContaining('photos/atlas/tomas.webp'));

    const priya = screen.getByAltText('Portrait of Priya Raman');
    expect(priya).toHaveAttribute('src', expect.stringContaining('photos/atlas/priya.webp'));
  });

  it('opens and closes an FAQ answer with aria-expanded', async () => {
    const user = userEvent.setup();
    render(<AtlasPage />);

    const question = screen.getByRole('button', { name: /Can I try Atlas before paying/ });
    expect(question).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(/free workspace includes every dashboard/i)).not.toBeInTheDocument();

    await user.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(/free workspace includes every dashboard/i)).toBeInTheDocument();

    await user.click(question);
    expect(question).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText(/free workspace includes every dashboard/i)).not.toBeInTheDocument();
  });

  it('shows a demo sign-up notice with role status when a plan is chosen', async () => {
    const user = userEvent.setup();
    render(<AtlasPage />);

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Choose Team' }));

    const notice = screen.getByRole('status');
    expect(notice).toHaveTextContent('Team plan selected.');
    expect(notice).toHaveTextContent('Demo only: sign-up and payments are not connected here.');
  });

  it('shows a demo sign-up notice from the closing CTA', async () => {
    const user = userEvent.setup();
    render(<AtlasPage />);

    await user.click(screen.getByRole('button', { name: 'Start free trial' }));

    expect(screen.getByRole('status')).toHaveTextContent(
      'Demo only: sign-up and payments are not connected here.'
    );
  });

  it('opens the mobile navigation and closes it with Escape, returning focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<AtlasPage />);

    const trigger = screen.getByRole('button', { name: 'Open menu' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const menu = screen.getByRole('navigation', { name: 'Mobile' });
    expect(within(menu).getByRole('link', { name: 'Pricing' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
