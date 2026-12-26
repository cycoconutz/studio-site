import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import '@fontsource/fraunces/600.css';
import '@fontsource/fraunces/700.css';
import '@fontsource/karla/400.css';
import '@fontsource/karla/500.css';
import '@fontsource/karla/700.css';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import Photo from '../../lib/photo';
import { ProductArt } from './art';
import { categories, formatPrice, products, type Category, type Product } from './data';
import './demo.css';

type Filter = 'All' | Category;
type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

type CartLine = {
  key: string;
  product: Product;
  options: Record<string, string>;
  qty: number;
};

type QuickView = {
  product: Product;
  options: Record<string, string>;
};

const sortLabels: Record<Sort, string> = {
  featured: 'Featured',
  'price-asc': 'Price: low to high',
  'price-desc': 'Price: high to low',
  'name-asc': 'Name A-Z',
};

const fieldPhotos = [
  {
    id: 'north-supply/backpacking' as const,
    title: 'The long way out',
    caption: 'Golden meadow, heavy pack, nowhere to be before supper.',
    alt: 'Hiker with a green and orange backpack walking through a golden meadow, seen from behind',
  },
  {
    id: 'north-supply/camp-coffee' as const,
    title: 'Coffee before the map',
    caption: 'A kettle poured slow into an enamel mug while the stove ticks cool.',
    alt: 'Hands pouring coffee from a kettle into an enamel mug beside a camp stove',
  },
  {
    id: 'north-supply/tent-dusk' as const,
    title: 'Camp holds the light',
    caption: 'A green tent glowing beside the fire as the pines go dark.',
    alt: 'Green tent glowing beside a warm campfire among pine trees at dusk',
  },
];

const fieldNotes = [
  {
    title: 'Packing for a wet weekend',
    readTime: '3 min read',
    body: 'Start with a dry layer in a roll-top, keep the tent body separate from the fly, and accept that the paper map will get damp. Three small dry bags beat one perfect system every time.',
  },
  {
    title: 'Waxing an anorak in four steps',
    readTime: '4 min read',
    body: 'Warm the cloth, work wax into the shoulders, hood and cuffs, hang it overnight, then wipe away the excess. Reproof once a season, or whenever water stops beading on the sleeve.',
  },
  {
    title: 'Choosing a lantern for camp',
    readTime: '2 min read',
    body: 'A low mode that lasts until morning matters more than a bright turbo setting you will use for ten seconds. Look for a warm tint, a steady base and a bail that hangs flat from a branch.',
  },
];

function StarIcon() {
  return (
    <svg className="ns-star" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path
        d="M10 1.8 L12.5 7.1 L18.3 7.8 L14 11.8 L15.1 17.6 L10 14.7 L4.9 17.6 L6 11.8 L1.7 7.8 L7.5 7.1 Z"
        fill="currentColor"
      />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg className="ns-bag-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M5 8 H19 L20.2 20 H3.8 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 9 V6.8 A3.5 3.5 0 0 1 15.5 6.8 V9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MarkIcon() {
  return (
    <svg className="ns-mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="14.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16 5 L20 14 H12 Z" fill="currentColor" />
      <path d="M16 27 L20 18 H12 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}

function useDialogBehavior(open: boolean, onClose: () => void) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;
    const autofocus = panel.querySelector<HTMLElement>('[data-autofocus]');
    (autofocus ?? panel).focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return panelRef;
}

function optionSummary(options: Record<string, string>): string {
  return Object.entries(options)
    .map(([label, value]) => `${label}: ${value}`)
    .join(', ');
}

export default function NorthSupplyPage() {
  useDocumentMeta(
    'North Supply · Showcase demo',
    'Outdoor gear storefront demo with category filters, quick view and a working cart.'
  );

  const [filter, setFilter] = useState<Filter>('All');
  const [sort, setSort] = useState<Sort>('featured');
  const [quick, setQuick] = useState<QuickView | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const quickTriggerRef = useRef<HTMLButtonElement | null>(null);
  const cartTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeQuick = useCallback(() => {
    setQuick(null);
    const trigger = quickTriggerRef.current;
    if (trigger) trigger.focus();
  }, []);

  const closeCart = useCallback(() => {
    setCartOpen(false);
    setCheckoutNotice(false);
    const trigger = cartTriggerRef.current;
    if (trigger) trigger.focus();
  }, []);

  const quickPanelRef = useDialogBehavior(quick !== null, closeQuick);
  const cartPanelRef = useDialogBehavior(cartOpen, closeCart);

  const visibleProducts = useMemo(() => {
    const base = filter === 'All' ? products : products.filter((product) => product.category === filter);
    const sorted = [...base];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sort === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    return sorted;
  }, [filter, sort]);

  const cartCount = lines.reduce((total, line) => total + line.qty, 0);
  const subtotal = lines.reduce((total, line) => total + line.product.price * line.qty, 0);

  function openQuick(product: Product, trigger: HTMLButtonElement | null) {
    quickTriggerRef.current = trigger;
    setQuick({
      product,
      options: { [product.options.label]: product.options.values[0] },
    });
  }

  function addToCart() {
    if (!quick) return;
    const { product, options } = quick;
    const key = `${product.id}::${Object.entries(options)
      .map(([label, value]) => `${label}=${value}`)
      .join('|')}`;
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) {
        return current.map((line) => (line.key === key ? { ...line, qty: line.qty + 1 } : line));
      }
      return [...current, { key, product, options, qty: 1 }];
    });
    closeQuick();
  }

  function changeQuantity(key: string, delta: number) {
    setLines((current) =>
      current.flatMap((line) => {
        if (line.key !== key) return [line];
        const nextQty = line.qty + delta;
        return nextQty <= 0 ? [] : [{ ...line, qty: nextQty }];
      })
    );
  }

  function removeLine(key: string) {
    setLines((current) => current.filter((line) => line.key !== key));
  }

  return (
    <div className="demo demo-north-supply">
      <div className="ns-announcement">
        <p>
          <span className="ns-announcement-tag">Field catalog</span>
          Free shipping over $75. Demo storefront, no real orders are placed.
        </p>
      </div>

      <header className="ns-header">
        <div className="ns-wrap ns-header-inner">
          <a className="ns-brand" href="#top" aria-label="North Supply home">
            <MarkIcon />
            <span className="ns-brand-name">North Supply</span>
          </a>
          <nav className="ns-nav" aria-label="Shop sections">
            <a href="#shop">Shop</a>
            <a href="#story">Our story</a>
            <a href="#field-notes">Field notes</a>
          </nav>
          <button
            type="button"
            ref={cartTriggerRef}
            className="ns-cart-button"
            onClick={() => {
              setCheckoutNotice(false);
              setCartOpen(true);
            }}
            aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
          >
            <BagIcon />
            <span className="ns-cart-label">Cart</span>
            <span className="ns-cart-count" data-testid="cart-count">
              {cartCount}
            </span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="ns-hero" aria-labelledby="ns-hero-title">
          <div className="ns-wrap ns-hero-grid">
            <div className="ns-hero-copy">
              <p className="ns-kicker">Volume four · Autumn catalog</p>
              <h1 id="ns-hero-title" className="ns-hero-title">
                Gear for the <span className="ns-hero-accent">long way round.</span>
              </h1>
              <p className="ns-hero-lede">
                Field-tested packs, shelters, stoves and layers for slow weekends outside. Twelve
                good things, chosen carefully, built to be mended and carried for years.
              </p>
              <div className="ns-hero-actions">
                <a className="ns-button ns-button--forest" href="#shop">
                  Shop the collection
                </a>
                <a className="ns-button ns-button--ghost" href="#field-notes">
                  Read the field notes
                </a>
              </div>
              <dl className="ns-hero-facts">
                <div>
                  <dt>Goods in catalog</dt>
                  <dd>12</dd>
                </div>
                <div>
                  <dt>Aisles</dt>
                  <dd>5</dd>
                </div>
                <div>
                  <dt>Ships from</dt>
                  <dd>Tallow Ridge (fictional)</dd>
                </div>
              </dl>
            </div>
            <figure className="ns-hero-figure">
              <div className="ns-hero-plate">
                <Photo
                  id="north-supply/hero"
                  className="ns-hero-photo"
                  alt="A couple sitting beside a yellow tent with green packs in an autumn meadow, warm daylight"
                  sizes="(min-width: 940px) 46vw, 100vw"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <figcaption>
                Plate one: autumn meadow camp below Tallow Ridge. Stock photograph for this demo.
              </figcaption>
              <span className="ns-stamp" aria-hidden="true">
                <span>Tested wet</span>
                <span>Demo catalog</span>
              </span>
            </figure>
          </div>
        </section>

        <section className="ns-field-band ns-section" aria-labelledby="ns-field-title">
          <div className="ns-wrap">
            <div className="ns-section-head">
              <div>
                <p className="ns-kicker">From the field</p>
                <h2 id="ns-field-title" className="ns-section-title">
                  Days the gear earns its keep.
                </h2>
              </div>
              <p className="ns-section-note">
                Photographs from the meadow, the stove and the camp at dusk. Fictional brand, real
                kind of weekend.
              </p>
            </div>
            <ul className="ns-field-grid">
              {fieldPhotos.map((photo) => (
                <li key={photo.id} className="ns-field-card">
                  <figure>
                    <div className="ns-field-photo">
                      <Photo
                        id={photo.id}
                        alt={photo.alt}
                        sizes="(min-width: 860px) 31vw, (min-width: 560px) 45vw, 100vw"
                        loading="lazy"
                      />
                    </div>
                    <figcaption className="ns-field-caption">
                      <h3>{photo.title}</h3>
                      <p>{photo.caption}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="shop" className="ns-shop ns-section" aria-labelledby="ns-shop-title">
          <div className="ns-wrap">
            <div className="ns-section-head ns-shop-head">
              <div>
                <p className="ns-kicker">The catalog</p>
                <h2 id="ns-shop-title" className="ns-section-title">
                  Twelve things worth carrying.
                </h2>
              </div>
              <p className="ns-section-note">
                Every product, price and review below is invented for this demo storefront.
              </p>
            </div>

            <div className="ns-controls">
              <div className="ns-chips" role="group" aria-label="Filter by category">
                {(['All', ...categories] as Filter[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="ns-chip"
                    aria-pressed={filter === item}
                    onClick={() => setFilter(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="ns-sort">
                <label htmlFor="ns-sort">Sort by</label>
                <select
                  id="ns-sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                >
                  {(Object.keys(sortLabels) as Sort[]).map((key) => (
                    <option key={key} value={key}>
                      {sortLabels[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="ns-result-count" role="status">
              Showing {visibleProducts.length} of {products.length} goods
            </p>

            <ul className="ns-grid" aria-label="Products">
              {visibleProducts.map((product) => (
                <li key={product.id} className={`ns-card ns-card--${product.tone}`}>
                  <div className="ns-card-art">
                    {product.tag ? <span className="ns-card-tag">{product.tag}</span> : null}
                    <ProductArt kind={product.art} />
                  </div>
                  <div className="ns-card-body">
                    <p className="ns-card-category">{product.category}</p>
                    <h3 className="ns-card-name">{product.name}</h3>
                    <p className="ns-card-blurb">{product.blurb}</p>
                    <div className="ns-card-meta">
                      <span className="ns-card-price">{formatPrice(product.price)}</span>
                      <span
                        className="ns-rating"
                        role="img"
                        aria-label={`Rated ${product.rating} out of 5 from ${product.reviews} reviews`}
                      >
                        <StarIcon />
                        {product.rating.toFixed(1)}
                        <span className="ns-rating-count">({product.reviews})</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      className="ns-quick-button"
                      onClick={(event) => openQuick(product, event.currentTarget)}
                      aria-label={`Quick view: ${product.name}`}
                    >
                      Quick view
                      <span aria-hidden="true">+</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="story" className="ns-story ns-section" aria-labelledby="ns-story-title">
          <div className="ns-wrap">
            <div className="ns-story-head">
              <p className="ns-kicker ns-kicker--light">Our story</p>
              <h2 id="ns-story-title" className="ns-section-title ns-section-title--light">
                Built to be repaired, not replaced.
              </h2>
              <p className="ns-story-lede">
                North Supply is a small fictional outfitter with a simple habit: list the fabric,
                list the weight, and show you how to fix the thing when it wears out.
              </p>
            </div>
            <div className="ns-principles">
              <article>
                <h3>Repair before replace</h3>
                <p>
                  Every item has a repair path: patches, buckles, laces and resolable soles,
                  written out in plain language on the tag.
                </p>
              </article>
              <article>
                <h3>Small runs, honest materials</h3>
                <p>
                  We make fewer things, name the cloth and the hardware, and leave out the numbers
                  that only exist to impress a spreadsheet.
                </p>
              </article>
              <article>
                <h3>Tested in the wet north</h3>
                <p>
                  Our test cabin sits above Tallow Ridge in this demo&apos;s imagination. Sample
                  gear is walked, rained on and mended before it earns a page.
                </p>
              </article>
            </div>
            <p className="ns-story-disclaimer">
              North Supply is a fictional brand made for this showcase. Products, prices, ratings
              and field notes are invented; nothing can be purchased.
            </p>
          </div>
        </section>

        <section id="field-notes" className="ns-notes ns-section" aria-labelledby="ns-notes-title">
          <div className="ns-wrap">
            <div className="ns-section-head">
              <div>
                <p className="ns-kicker">Field notes</p>
                <h2 id="ns-notes-title" className="ns-section-title">
                  Notes from the porch.
                </h2>
              </div>
              <p className="ns-section-note">
                Short guides from the fictional shop floor, written for this demo.
              </p>
            </div>
            <div className="ns-notes-grid">
              {fieldNotes.map((note) => (
                <article key={note.title} className="ns-note">
                  <p className="ns-note-meta">Field note · {note.readTime}</p>
                  <h3>{note.title}</h3>
                  <p>{note.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="ns-footer">
        <div className="ns-wrap ns-footer-inner">
          <div className="ns-footer-brand">
            <MarkIcon />
            <div>
              <p className="ns-footer-name">North Supply</p>
              <p className="ns-footer-line">Outdoor goods for the long way round. Fictional demo brand.</p>
            </div>
          </div>
          <nav className="ns-footer-nav" aria-label="Footer">
            <a href="#shop">Shop</a>
            <a href="#story">Our story</a>
            <a href="#field-notes">Field notes</a>
            <a href="#top">Back to top</a>
          </nav>
          <p className="ns-footer-small">
            Demo storefront. Checkout is not connected and no payment is collected.
          </p>
        </div>
      </footer>

      {quick ? (
        <div
          className="ns-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeQuick();
          }}
        >
          <div
            className="ns-quick"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ns-quick-title"
            ref={quickPanelRef}
            tabIndex={-1}
          >
            <button
              type="button"
              className="ns-close"
              onClick={closeQuick}
              aria-label="Close quick view"
              data-autofocus
            >
              <span aria-hidden="true">×</span>
            </button>
            <div className={`ns-quick-art ns-card--${quick.product.tone}`}>
              <ProductArt kind={quick.product.art} />
            </div>
            <div className="ns-quick-body">
              <p className="ns-card-category">{quick.product.category}</p>
              <h2 id="ns-quick-title" className="ns-quick-title">
                {quick.product.name}
              </h2>
              <div className="ns-quick-meta">
                <span className="ns-card-price">{formatPrice(quick.product.price)}</span>
                <span
                  className="ns-rating"
                  role="img"
                  aria-label={`Rated ${quick.product.rating} out of 5 from ${quick.product.reviews} reviews`}
                >
                  <StarIcon />
                  {quick.product.rating.toFixed(1)}
                  <span className="ns-rating-count">({quick.product.reviews})</span>
                </span>
              </div>
              <p className="ns-quick-blurb">{quick.product.blurb}</p>
              <ul className="ns-quick-specs">
                {quick.product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>

              <fieldset className="ns-option-group">
                <legend>{quick.product.options.label}</legend>
                <div className="ns-option-row">
                  {quick.product.options.values.map((value) => (
                    <label key={value} className="ns-option">
                      <input
                        type="radio"
                        name="ns-quick-option"
                        value={value}
                        checked={quick.options[quick.product.options.label] === value}
                        onChange={() =>
                          setQuick((current) =>
                            current
                              ? {
                                  ...current,
                                  options: {
                                    ...current.options,
                                    [current.product.options.label]: value,
                                  },
                                }
                              : current
                          )
                        }
                      />
                      <span>{value}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="ns-quick-actions">
                <button type="button" className="ns-button ns-button--forest" onClick={addToCart}>
                  Add to cart
                </button>
                <p className="ns-quick-hint">
                  Selected: {optionSummary(quick.options)}. Demo only, nothing is ordered.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {cartOpen ? (
        <div
          className="ns-overlay ns-overlay--drawer"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeCart();
          }}
        >
          <div
            className="ns-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            ref={cartPanelRef}
            tabIndex={-1}
          >
            <div className="ns-drawer-head">
              <div>
                <p className="ns-kicker">Your pack</p>
                <h2 className="ns-drawer-title">
                  Cart <span className="ns-drawer-count">({cartCount})</span>
                </h2>
              </div>
              <button
                type="button"
                className="ns-close"
                onClick={closeCart}
                aria-label="Close cart"
                data-autofocus
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="ns-drawer-body">
              {lines.length === 0 ? (
                <div className="ns-empty">
                  <p className="ns-empty-title">Your pack is empty.</p>
                  <p>Add something worth carrying from the catalog.</p>
                  <button type="button" className="ns-button ns-button--ghost" onClick={closeCart}>
                    Browse the collection
                  </button>
                </div>
              ) : (
                <ul className="ns-lines" aria-label="Cart items">
                  {lines.map((line) => {
                    const options = optionSummary(line.options);
                    return (
                      <li key={line.key} className="ns-line">
                        <div className={`ns-line-art ns-card--${line.product.tone}`}>
                          <ProductArt kind={line.product.art} />
                        </div>
                        <div className="ns-line-info">
                          <div className="ns-line-top">
                            <p className="ns-line-name">{line.product.name}</p>
                            <p className="ns-line-price">
                              {formatPrice(line.product.price * line.qty)}
                            </p>
                          </div>
                          <p className="ns-line-option">{options}</p>
                          <div className="ns-line-actions">
                            <div className="ns-stepper">
                              <button
                                type="button"
                                onClick={() => changeQuantity(line.key, -1)}
                                aria-label={`Decrease quantity for ${line.product.name} (${options})`}
                              >
                                <span aria-hidden="true">−</span>
                              </button>
                              <span className="ns-qty" aria-label={`Quantity ${line.qty}`}>
                                {line.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => changeQuantity(line.key, 1)}
                                aria-label={`Increase quantity for ${line.product.name} (${options})`}
                              >
                                <span aria-hidden="true">+</span>
                              </button>
                            </div>
                            <button
                              type="button"
                              className="ns-remove"
                              onClick={() => removeLine(line.key)}
                              aria-label={`Remove ${line.product.name} from cart`}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="ns-drawer-foot">
              <div className="ns-subtotal-row">
                <span>Subtotal</span>
                <strong data-testid="cart-subtotal">{formatPrice(subtotal)}</strong>
              </div>
              <p className="ns-drawer-small">
                Taxes and shipping are invented at the next step, which this demo does not have.
              </p>
              {checkoutNotice ? (
                <p className="ns-notice" role="status">
                  Demo storefront. Checkout is not connected.
                </p>
              ) : null}
              <button
                type="button"
                className="ns-button ns-button--rust ns-button--full"
                onClick={() => setCheckoutNotice(true)}
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
