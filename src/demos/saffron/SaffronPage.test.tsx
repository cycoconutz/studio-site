import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SaffronPage from './SaffronPage';

describe('Saffron demo', () => {
  it('sets the document title', () => {
    render(<SaffronPage />);
    expect(document.title).toBe('Saffron · Showcase demo');
  });

  it('renders the oven hero photograph eagerly and six lazy gallery photographs with alt text', () => {
    render(<SaffronPage />);

    const hero = screen.getByRole('img', {
      name: /rustic pizza on a peel in front of a glowing wood-fired oven/i,
    });
    expect(hero).toHaveAttribute('loading', 'eager');
    expect(hero).toHaveAttribute('fetchpriority', 'high');
    expect(hero).toHaveAttribute('width', '960');
    expect(hero).toHaveAttribute('height', '600');

    const galleryAlts = [
      /Overhead sliced pizza on dark slate with a wine glass and scattered olives/i,
      /Bowl of spaghetti bolognese topped with parmesan on a dark table/i,
      /Charred pepper and vegetable skewers on dark stone/i,
      /Slice of layered chocolate cake on a white plate with a gold spoon/i,
      /Martini glass with a lemon twist on dark wood/i,
      /Warm wood-panelled restaurant interior with a bar and pendant lights/i,
    ];
    for (const alt of galleryAlts) {
      const photo = screen.getByRole('img', { name: alt });
      expect(photo).toHaveAttribute('loading', 'lazy');
      expect(photo).toHaveAttribute('width', '720');
      expect(photo).toHaveAttribute('height', '540');
    }
  });

  it('switches menu tabs and updates aria-selected and the listed dishes', async () => {
    const user = userEvent.setup();
    render(<SaffronPage />);

    const smallPlates = screen.getByRole('tab', { name: 'Small plates' });
    const woodFired = screen.getByRole('tab', { name: 'Wood-fired' });
    expect(smallPlates).toHaveAttribute('aria-selected', 'true');
    expect(woodFired).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByText('Charred leeks, hazelnut romesco')).toBeInTheDocument();
    expect(screen.queryByText('Ember lamb shoulder, mint gremolata')).not.toBeInTheDocument();

    await user.click(woodFired);
    expect(woodFired).toHaveAttribute('aria-selected', 'true');
    expect(smallPlates).toHaveAttribute('aria-selected', 'false');
    expect(screen.getByText('Ember lamb shoulder, mint gremolata')).toBeInTheDocument();
    expect(screen.queryByText('Charred leeks, hazelnut romesco')).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: 'Desserts' }));
    expect(screen.getByText('Saffron honey custard')).toBeInTheDocument();
  });

  it('shows validation alerts on an empty reservation submit', async () => {
    const user = userEvent.setup();
    render(<SaffronPage />);

    await user.click(screen.getByRole('button', { name: 'Request reservation' }));

    const alerts = screen.getAllByRole('alert');
    expect(alerts.length).toBeGreaterThanOrEqual(4);
    expect(screen.getByText('Enter your name.')).toBeInTheDocument();
    expect(screen.getByText('Choose a date.')).toBeInTheDocument();
    expect(screen.getByText('Choose a time.')).toBeInTheDocument();
    expect(screen.getByText('Choose a party size.')).toBeInTheDocument();
    expect(screen.queryByText(/Demo reservation only/i)).not.toBeInTheDocument();
  });

  it('shows a demo confirmation with the entered values and lets the guest start over', async () => {
    const user = userEvent.setup();
    render(<SaffronPage />);

    await user.type(screen.getByLabelText('Name'), 'Mara Finch');
    fireEvent.change(screen.getByLabelText('Date'), { target: { value: '2027-02-14' } });
    await user.selectOptions(screen.getByLabelText('Time'), '19:30');
    await user.selectOptions(screen.getByLabelText('Party size'), '4');
    await user.click(screen.getByRole('button', { name: 'Request reservation' }));

    const confirmation = screen.getByRole('status');
    expect(confirmation).toHaveTextContent('Mara Finch');
    expect(confirmation).toHaveTextContent('4 guests');
    expect(confirmation).toHaveTextContent('2027-02-14');
    expect(confirmation).toHaveTextContent('19:30');
    expect(confirmation).toHaveTextContent('Demo reservation only, no table is actually booked.');

    await user.click(screen.getByRole('button', { name: 'Make another reservation' }));
    expect(screen.getByRole('button', { name: 'Request reservation' })).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('opens the mobile navigation and closes it with Escape, returning focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<SaffronPage />);

    const trigger = screen.getByRole('button', { name: 'Open menu' });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: 'Mobile' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Mobile' })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });
});
