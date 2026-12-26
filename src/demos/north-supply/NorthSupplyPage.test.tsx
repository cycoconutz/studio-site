import { render, screen, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import NorthSupplyPage from './NorthSupplyPage';
import { products } from './data';

function renderPage() {
  return render(<NorthSupplyPage />);
}

function productList() {
  return within(screen.getByRole('list', { name: 'Products' }));
}

describe('North Supply demo', () => {
  it('sets the pinned document title', () => {
    renderPage();
    expect(document.title).toBe('North Supply · Showcase demo');
  });

  it('renders the hero photograph eagerly and the field photos lazily with descriptive alt text', () => {
    renderPage();

    const hero = screen.getByRole('img', {
      name: /couple sitting beside a yellow tent with green packs in an autumn meadow/i,
    });
    expect(hero).toHaveAttribute('loading', 'eager');
    expect(hero).toHaveAttribute('fetchpriority', 'high');
    expect(hero).toHaveAttribute('width', '960');
    expect(hero).toHaveAttribute('height', '600');

    const fieldPhotos = [
      /Hiker with a green and orange backpack walking through a golden meadow/i,
      /Hands pouring coffee from a kettle into an enamel mug beside a camp stove/i,
      /Green tent glowing beside a warm campfire among pine trees at dusk/i,
    ];
    for (const alt of fieldPhotos) {
      const photo = screen.getByRole('img', { name: alt });
      expect(photo).toHaveAttribute('loading', 'lazy');
      expect(photo).toHaveAttribute('width', '720');
      expect(photo).toHaveAttribute('height', '540');
    }
  });

  it('filters products by category and updates the count', async () => {
    const user = userEvent.setup();
    renderPage();

    expect(productList().getAllByRole('listitem')).toHaveLength(products.length);

    const shelterChip = screen.getByRole('button', { name: 'Shelter' });
    await user.click(shelterChip);

    expect(shelterChip).toHaveAttribute('aria-pressed', 'true');
    const shelterProducts = products.filter((p) => p.category === 'Shelter');
    expect(productList().getAllByRole('listitem')).toHaveLength(shelterProducts.length);
    expect(shelterProducts.every((p) => screen.getByRole('heading', { name: p.name }))).toBe(true);
  });

  it('sorts products by price and by name', async () => {
    const user = userEvent.setup();
    renderPage();

    const sort = screen.getByLabelText('Sort by');

    await user.selectOptions(sort, 'price-asc');
    const ascending = [...products].sort((a, b) => a.price - b.price);
    expect(productList().getAllByRole('heading', { level: 3 })[0]).toHaveTextContent(
      ascending[0].name
    );

    await user.selectOptions(sort, 'price-desc');
    const descending = [...products].sort((a, b) => b.price - a.price);
    expect(productList().getAllByRole('heading', { level: 3 })[0]).toHaveTextContent(
      descending[0].name
    );

    await user.selectOptions(sort, 'name-asc');
    const alphabetical = [...products].sort((a, b) => a.name.localeCompare(b.name));
    expect(productList().getAllByRole('heading', { level: 3 })[0]).toHaveTextContent(
      alphabetical[0].name
    );
  });

  it('adds a product from quick view with the selected option and updates the count', async () => {
    const user = userEvent.setup();
    renderPage();

    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');

    await user.click(screen.getByRole('button', { name: /Quick view: Tallow Ridge 2P Tent/ }));
    const dialog = screen.getByRole('dialog', { name: /Tallow Ridge 2P Tent/ });
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    await user.click(within(dialog).getByRole('radio', { name: 'Sandstone' }));
    await user.click(within(dialog).getByRole('button', { name: 'Add to cart' }));

    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');

    await user.click(screen.getByRole('button', { name: /Open cart/ }));
    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    const cartItems = within(drawer).getByRole('list', { name: 'Cart items' });
    expect(within(cartItems).getByText('Tallow Ridge 2P Tent')).toBeInTheDocument();
    expect(within(cartItems).getByText(/Sandstone/)).toBeInTheDocument();
    expect(within(cartItems).getByText('$349.00')).toBeInTheDocument();
    expect(within(drawer).getByTestId('cart-subtotal')).toHaveTextContent('$349.00');
  });

  it('updates totals with quantity steppers and removes a line at zero', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: /Quick view: Firefly Lantern/ }));
    await user.click(screen.getByRole('button', { name: 'Add to cart' }));
    await user.click(screen.getByRole('button', { name: /Open cart/ }));

    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    expect(within(drawer).getByTestId('cart-subtotal')).toHaveTextContent('$64.00');

    await user.click(within(drawer).getByRole('button', { name: /Increase quantity for Firefly Lantern/ }));
    expect(screen.getByTestId('cart-count')).toHaveTextContent('2');
    expect(within(drawer).getByTestId('cart-subtotal')).toHaveTextContent('$128.00');

    await user.click(within(drawer).getByRole('button', { name: /Decrease quantity for Firefly Lantern/ }));
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
    expect(within(drawer).getByTestId('cart-subtotal')).toHaveTextContent('$64.00');

    await user.click(within(drawer).getByRole('button', { name: /Decrease quantity for Firefly Lantern/ }));
    expect(screen.getByTestId('cart-count')).toHaveTextContent('0');
    expect(within(drawer).queryByText('Firefly Lantern')).not.toBeInTheDocument();
    expect(within(drawer).getByText('Your pack is empty.')).toBeInTheDocument();
    expect(within(drawer).getByTestId('cart-subtotal')).toHaveTextContent('$0.00');
  });

  it('shows the demo checkout notice and keeps the cart intact', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: /Quick view: Firefly Lantern/ }));
    await user.click(screen.getByRole('button', { name: 'Add to cart' }));
    await user.click(screen.getByRole('button', { name: /Open cart/ }));

    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    await user.click(within(drawer).getByRole('button', { name: 'Checkout' }));

    expect(within(drawer).getByText('Demo storefront. Checkout is not connected.')).toBeInTheDocument();
    expect(within(drawer).getByText('Firefly Lantern')).toBeInTheDocument();
    expect(within(drawer).getByTestId('cart-subtotal')).toHaveTextContent('$64.00');
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
  });

  it('removes a line with the remove button and updates count and totals', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: /Quick view: Firefly Lantern/ }));
    await user.click(screen.getByRole('button', { name: 'Add to cart' }));
    await user.click(screen.getByRole('button', { name: /Quick view: Enamel Mug Pair/ }));
    await user.click(screen.getByRole('button', { name: 'Add to cart' }));
    await user.click(screen.getByRole('button', { name: /Open cart/ }));

    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    expect(screen.getByTestId('cart-count')).toHaveTextContent('2');
    expect(within(drawer).getByTestId('cart-subtotal')).toHaveTextContent('$92.00');

    await user.click(within(drawer).getByRole('button', { name: 'Remove Enamel Mug Pair from cart' }));
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1');
    expect(within(drawer).queryByText('Enamel Mug Pair')).not.toBeInTheDocument();
    expect(within(drawer).getByTestId('cart-subtotal')).toHaveTextContent('$64.00');
  });

  it('keeps separate cart lines for the same product in different colours', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: /Quick view: Firefly Lantern/ }));
    const first = screen.getByRole('dialog', { name: /Firefly Lantern/ });
    await user.click(within(first).getByRole('radio', { name: 'Forest' }));
    await user.click(within(first).getByRole('button', { name: 'Add to cart' }));

    await user.click(screen.getByRole('button', { name: /Quick view: Firefly Lantern/ }));
    const second = screen.getByRole('dialog', { name: /Firefly Lantern/ });
    await user.click(within(second).getByRole('radio', { name: 'Brass' }));
    await user.click(within(second).getByRole('button', { name: 'Add to cart' }));

    expect(screen.getByTestId('cart-count')).toHaveTextContent('2');
    await user.click(screen.getByRole('button', { name: /Open cart/ }));
    const drawer = screen.getByRole('dialog', { name: 'Shopping cart' });
    const items = within(drawer).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(within(drawer).getByText(/Colour: Forest/)).toBeInTheDocument();
    expect(within(drawer).getByText(/Colour: Brass/)).toBeInTheDocument();
    expect(within(drawer).getByTestId('cart-subtotal')).toHaveTextContent('$128.00');
  });

  it('closes the cart drawer with Escape and returns focus to the cart button', async () => {
    const user = userEvent.setup();
    renderPage();

    const cartButton = screen.getByRole('button', { name: /Open cart/ });
    await user.click(cartButton);
    expect(screen.getByRole('dialog', { name: 'Shopping cart' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: 'Shopping cart' })).not.toBeInTheDocument();
    expect(cartButton).toHaveFocus();
  });

  it('closes quick view with Escape and returns focus to the trigger', async () => {
    const user = userEvent.setup();
    renderPage();

    const trigger = screen.getByRole('button', { name: /Quick view: Firefly Lantern/ });
    await user.click(trigger);
    expect(screen.getByRole('dialog', { name: /Firefly Lantern/ })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: /Firefly Lantern/ })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes quick view when the backdrop is clicked, not when the panel is clicked', async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole('button', { name: /Quick view: Firefly Lantern/ }));
    const dialog = screen.getByRole('dialog', { name: /Firefly Lantern/ });
    fireEvent.mouseDown(dialog);
    expect(dialog).toBeInTheDocument();

    const overlay = dialog.parentElement as HTMLElement;
    fireEvent.mouseDown(overlay);
    expect(screen.queryByRole('dialog', { name: /Firefly Lantern/ })).not.toBeInTheDocument();
  });
});
