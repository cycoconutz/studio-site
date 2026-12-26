import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Header from './Header';

function renderHeader() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Header />
    </MemoryRouter>
  );
}

describe('Header', () => {
  it('shows the descriptor when the brand name is empty and renders the CTA', () => {
    renderHeader();
    expect(screen.getAllByText('Full-stack developer').length).toBeGreaterThan(0);
    const ctas = screen.getAllByRole('link', { name: 'Start a project' });
    expect(ctas.length).toBeGreaterThan(0);
    expect(ctas[0]).toHaveAttribute('href', '#contact');
  });

  it('toggles the mobile menu and closes it with Escape', async () => {
    const user = userEvent.setup();
    renderHeader();
    const button = screen.getByRole('button', { name: 'Open menu' });
    const panel = document.getElementById('site-menu');

    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(panel).toHaveAttribute('data-open', 'false');

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button).toHaveAccessibleName('Close menu');
    expect(panel).toHaveAttribute('data-open', 'true');

    await user.keyboard('{Escape}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAccessibleName('Open menu');
    expect(panel).toHaveAttribute('data-open', 'false');
    expect(button).toHaveFocus();
  });

  it('closes the mobile menu after choosing a link', async () => {
    const user = userEvent.setup();
    renderHeader();
    const button = screen.getByRole('button', { name: 'Open menu' });
    const panel = document.getElementById('site-menu');
    await user.click(button);
    const workLink = screen.getAllByRole('link', { name: 'Work' }).at(-1);
    expect(workLink).toBeDefined();
    await user.click(workLink!);
    expect(panel).toHaveAttribute('data-open', 'false');
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders a skip link to the main content', () => {
    renderHeader();
    const skip = screen.getByRole('link', { name: 'Skip to main content' });
    expect(skip).toHaveAttribute('href', '#main');
  });

  it('deepens the floating bar once content scrolls underneath it', async () => {
    renderHeader();
    const header = document.querySelector('.site-header');
    expect(header).toHaveAttribute('data-scrolled', 'false');
    const original = Object.getOwnPropertyDescriptor(window, 'scrollY');
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 240 });
    fireEvent.scroll(window);
    await waitFor(() => expect(header).toHaveAttribute('data-scrolled', 'true'));
    if (original) {
      Object.defineProperty(window, 'scrollY', original);
    } else {
      Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
    }
    fireEvent.scroll(window);
    await waitFor(() => expect(header).toHaveAttribute('data-scrolled', 'false'));
  });
});
