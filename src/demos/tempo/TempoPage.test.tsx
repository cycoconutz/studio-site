import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TempoPage from './TempoPage';

describe('Tempo demo', () => {
  it('sets the document title', () => {
    render(<TempoPage />);
    expect(document.title).toBe('Tempo · Showcase demo');
  });

  it('filters the timetable by class type and instructor', async () => {
    const user = userEvent.setup();
    render(<TempoPage />);

    expect(screen.getByRole('button', { name: /Sunrise Strength/ })).toBeInTheDocument();

    const yogaChip = screen.getByRole('button', { name: 'Yoga' });
    await user.click(yogaChip);
    expect(yogaChip).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: /All classes/ })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
    expect(screen.queryByRole('button', { name: /Sunrise Strength/ })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Power Yoga Flow/ })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /All classes/ }));
    const select = screen.getByLabelText('Instructor');
    await user.selectOptions(select, 'jonas');
    expect(screen.queryByRole('button', { name: /Sunrise Strength/ })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Night Ride 40/ })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Yoga' }));
    expect(screen.getByText('No classes match these filters.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Night Ride 40/ })).not.toBeInTheDocument();
  });

  it('reserves a spot, updates My bookings and spots left, and cancels the booking', async () => {
    const user = userEvent.setup();
    render(<TempoPage />);

    const trigger = screen.getByRole('button', { name: /Sunrise Strength/ });
    await user.click(trigger);

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('heading', { name: 'Sunrise Strength' })).toBeInTheDocument();
    expect(within(dialog).getByText('6 spots left')).toBeInTheDocument();
    expect(screen.getByText('No classes booked yet.')).toBeInTheDocument();

    await user.click(within(dialog).getByRole('button', { name: 'Reserve spot' }));
    expect(within(dialog).getByText('5 spots left')).toBeInTheDocument();
    expect(
      within(dialog).getByRole('button', { name: 'Cancel booking' })
    ).toBeInTheDocument();
    expect(within(dialog).getByRole('status')).toHaveTextContent('Spot reserved.');

    const bookings = screen.getByRole('region', { name: 'My bookings' });
    expect(within(bookings).getByText('Sunrise Strength')).toBeInTheDocument();
    expect(within(bookings).getByTestId('bookings-count')).toHaveTextContent('1');

    await user.click(within(dialog).getByRole('button', { name: 'Cancel booking' }));
    expect(within(dialog).getByText('6 spots left')).toBeInTheDocument();
    expect(within(dialog).getByRole('button', { name: 'Reserve spot' })).toBeInTheDocument();
    expect(within(dialog).getByRole('status')).toHaveTextContent('Booking cancelled.');
    expect(within(bookings).getByText('No classes booked yet.')).toBeInTheDocument();
    expect(within(bookings).getByTestId('bookings-count')).toHaveTextContent('0');
  });

  it('cancels from My bookings, frees the spot, and shows the empty state after the last booking', async () => {
    const user = userEvent.setup();
    render(<TempoPage />);

    const trigger = screen.getByRole('button', { name: /Power Yoga Flow/ });
    await user.click(trigger);
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('10 spots left')).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: 'Reserve spot' }));
    expect(within(dialog).getByText('9 spots left')).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: 'Close class details' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const bookings = screen.getByRole('region', { name: 'My bookings' });
    await user.click(
      within(bookings).getByRole('button', { name: /Cancel Power Yoga Flow/i })
    );
    expect(within(bookings).getByText('No classes booked yet.')).toBeInTheDocument();
    expect(within(bookings).getByTestId('bookings-count')).toHaveTextContent('0');

    await user.click(trigger);
    const reopened = screen.getByRole('dialog');
    expect(within(reopened).getByText('10 spots left')).toBeInTheDocument();
    expect(within(reopened).getByRole('button', { name: 'Reserve spot' })).toBeInTheDocument();
  });

  it('announces feedback inside My bookings when cancelling from the list', async () => {
    const user = userEvent.setup();
    render(<TempoPage />);

    await user.click(screen.getByRole('button', { name: /Sunrise Strength/ }));
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: 'Reserve spot' }));
    await user.click(within(dialog).getByRole('button', { name: 'Close class details' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const bookings = screen.getByRole('region', { name: 'My bookings' });
    await user.click(within(bookings).getByRole('button', { name: /Cancel Sunrise Strength/i }));

    expect(within(bookings).getByRole('status')).toHaveTextContent(
      'Booking cancelled. Spot released.'
    );
    expect(within(bookings).getByText('No classes booked yet.')).toBeInTheDocument();
    expect(within(bookings).getByTestId('bookings-count')).toHaveTextContent('0');
  });

  it('closes the class dialog with Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    render(<TempoPage />);

    const trigger = screen.getByRole('button', { name: /Sunrise Strength/ });
    await user.click(trigger);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('renders the hero, coach and class-detail photos', async () => {
    const user = userEvent.setup();
    render(<TempoPage />);

    const hero = screen.getByAltText(/Lifter raising a dumbbell/i);
    expect(hero).toHaveAttribute('src', expect.stringContaining('photos/tempo/hero.webp'));
    expect(hero).toHaveAttribute('loading', 'eager');
    expect(hero).toHaveAttribute('fetchpriority', 'high');

    expect(screen.getByAltText(/Maya Chen smiling in sportswear/i)).toHaveAttribute(
      'src',
      expect.stringContaining('photos/tempo/instructor-1.webp')
    );
    expect(screen.getByAltText(/Andre Silva lifting dumbbells/i)).toHaveAttribute(
      'src',
      expect.stringContaining('photos/tempo/instructor-2.webp')
    );
    expect(screen.getByAltText(/Sofia Berg drinking water/i)).toHaveAttribute(
      'src',
      expect.stringContaining('photos/tempo/instructor-3.webp')
    );
    expect(screen.getByText('JW')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Sunrise Strength/ }));
    expect(
      within(screen.getByRole('dialog')).getByAltText(/lunge stretch on outdoor stone steps/i)
    ).toHaveAttribute('src', expect.stringContaining('photos/tempo/class-strength.webp'));
    await user.keyboard('{Escape}');

    await user.click(screen.getByRole('button', { name: /Power Yoga Flow/ }));
    expect(
      within(screen.getByRole('dialog')).getByAltText(/Standing yoga pose on lakeside rocks/i)
    ).toHaveAttribute('src', expect.stringContaining('photos/tempo/class-yoga.webp'));
  });

  it('opens the next class callout and shows the demo pass notice', async () => {
    const user = userEvent.setup();
    render(<TempoPage />);

    await user.click(screen.getByRole('button', { name: /Open next class details/i }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('heading', { name: 'Sunrise Strength' })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Choose Unlimited/ }));
    expect(screen.getByTestId('pass-notice')).toHaveTextContent(
      'Demo studio: pass checkout is not connected.'
    );
  });
});
