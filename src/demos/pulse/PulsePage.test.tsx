import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PulsePage from './PulsePage';

describe('Pulse demo', () => {
  it('sets the document title', () => {
    render(<PulsePage />);
    expect(document.title).toBe('Pulse · Showcase demo');
  });

  it('shows pinned KPI values for each range and keeps aria-pressed in sync', async () => {
    const user = userEvent.setup();
    render(<PulsePage />);

    const range = screen.getByRole('group', { name: 'Date range' });
    const chip7 = within(range).getByRole('button', { name: '7d' });
    const chip30 = within(range).getByRole('button', { name: '30d' });
    const chip90 = within(range).getByRole('button', { name: '90d' });

    expect(chip30).toHaveAttribute('aria-pressed', 'true');
    expect(chip7).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByTestId('kpi-revenue')).toHaveTextContent('$355,746');
    expect(screen.getByTestId('kpi-orders')).toHaveTextContent('2,659');
    expect(screen.getByTestId('kpi-aov')).toHaveTextContent('$133.79');
    expect(screen.getByTestId('kpi-ontime')).toHaveTextContent('94.6%');
    expect(screen.getAllByTestId('revenue-point')).toHaveLength(30);
    expect(screen.getByText('Showing 15 of 15 orders')).toBeInTheDocument();

    await user.click(chip7);
    expect(chip7).toHaveAttribute('aria-pressed', 'true');
    expect(chip30).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByTestId('kpi-revenue')).toHaveTextContent('$86,445');
    expect(screen.getByTestId('kpi-orders')).toHaveTextContent('625');
    expect(screen.getByTestId('kpi-aov')).toHaveTextContent('$138.31');
    expect(screen.getByTestId('kpi-ontime')).toHaveTextContent('93.9%');
    expect(screen.getAllByTestId('revenue-point')).toHaveLength(7);
    expect(screen.getByText('Showing 7 of 7 orders')).toBeInTheDocument();

    await user.click(chip90);
    expect(chip90).toHaveAttribute('aria-pressed', 'true');
    expect(chip7).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByTestId('kpi-revenue')).toHaveTextContent('$977,645');
    expect(screen.getByTestId('kpi-orders')).toHaveTextContent('7,292');
    expect(screen.getByTestId('kpi-aov')).toHaveTextContent('$134.07');
    expect(screen.getByTestId('kpi-ontime')).toHaveTextContent('94.3%');
    expect(screen.getAllByTestId('revenue-point')).toHaveLength(90);
    expect(screen.getByText('Showing 24 of 24 orders')).toBeInTheDocument();
  });

  it('shows a tooltip with the point value on chart hover', () => {
    render(<PulsePage />);
    const points = screen.getAllByTestId('revenue-point');
    fireEvent.mouseEnter(points[points.length - 1]);

    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveTextContent('Dec 22, 2026');
    expect(tooltip).toHaveTextContent('$13,879');
  });

  it('filters orders by status tab and search, and shows an empty state', async () => {
    const user = userEvent.setup();
    render(<PulsePage />);

    expect(screen.getByText('Showing 15 of 15 orders')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Delayed' }));
    expect(screen.getByRole('button', { name: 'Delayed' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Showing 3 of 15 orders')).toBeInTheDocument();
    const delayedRows = screen.getAllByTestId('order-row');
    expect(delayedRows).toHaveLength(3);
    for (const row of delayedRows) {
      expect(within(row).getByTestId('order-status')).toHaveTextContent('Delayed');
    }

    const search = screen.getByRole('searchbox', { name: 'Search orders' });
    await user.type(search, 'paper');
    expect(screen.getByText('Showing 1 of 15 orders')).toBeInTheDocument();
    expect(screen.getAllByTestId('order-row')).toHaveLength(1);
    expect(screen.getByTestId('order-id')).toHaveTextContent('PL-2028');

    await user.clear(search);
    await user.click(screen.getByRole('button', { name: 'All' }));
    await user.type(search, 'zzzz');
    expect(screen.getByText('Showing 0 of 15 orders')).toBeInTheDocument();
    expect(screen.queryAllByTestId('order-row')).toHaveLength(0);
    expect(screen.getByText('No orders match these filters.')).toBeInTheDocument();
  });

  it('sorts orders by Amount and updates aria-sort', async () => {
    const user = userEvent.setup();
    render(<PulsePage />);

    const amountHeader = screen.getByRole('columnheader', { name: /Amount/ });
    expect(amountHeader).toHaveAttribute('aria-sort', 'none');

    await user.click(screen.getByRole('button', { name: 'Amount' }));
    expect(amountHeader).toHaveAttribute('aria-sort', 'descending');

    const rows = screen.getAllByTestId('order-row');
    const amounts = rows.map((row) =>
      Number(within(row).getByTestId('order-amount').textContent?.replace(/[$,]/g, ''))
    );
    expect(amounts).toEqual([...amounts].sort((a, b) => b - a));
    expect(within(rows[0]).getByTestId('order-id')).toHaveTextContent('PL-2038');

    await user.click(screen.getByRole('button', { name: 'Amount' }));
    expect(amountHeader).toHaveAttribute('aria-sort', 'ascending');
    const ascendingRows = screen.getAllByTestId('order-row');
    expect(within(ascendingRows[0]).getByTestId('order-id')).toHaveTextContent('PL-2030');
  });

  it('toggles the sidebar with aria-expanded', async () => {
    const user = userEvent.setup();
    render(<PulsePage />);

    const toggle = screen.getByRole('button', { name: /sidebar/i });
    const initial = toggle.getAttribute('aria-expanded');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', initial === 'true' ? 'false' : 'true');

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', initial);
  });
});
