import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/work-sans/400.css';
import '@fontsource/work-sans/500.css';
import '@fontsource/work-sans/600.css';
import './demo.css';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import Photo from '../../lib/photo';
import {
  galleryDishes,
  hours,
  menuCategories,
  partySizes,
  timeSlots,
  type CategoryId,
} from './data';

function FlameMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path
        d="M16.4 3.5c1 4.6 6.6 7 6.6 13.4A7 7 0 0 1 16 24a7 7 0 0 1-7-7.1c0-3.1 1.7-4.9 2.8-6.4.4 2 1.2 3 2.2 3.7.1-4.1.6-7.4 2.4-10.7Z"
        fill="currentColor"
      />
      <path
        d="M16 26.5c2.6 0 4.4-1.7 4.4-3.9 0-1.8-1.1-2.8-2-3.9-.3 1.1-.9 1.8-1.7 2.2 0-1.7-.5-3-1.4-4.2-1.2 1.5-2.2 3-2.2 5.2 0 2.5 1.4 4.6 2.9 4.6Z"
        fill="#191614"
        opacity="0.82"
      />
    </svg>
  );
}

function DishArt({ kind }: { kind: 'leeks' | 'lamb' | 'custard' | 'bread' }) {
  if (kind === 'leeks') {
    return (
      <svg viewBox="0 0 240 180" aria-hidden="true" focusable="false">
        <rect width="240" height="180" fill="#22251B" />
        <circle cx="120" cy="92" r="64" fill="#2C3022" stroke="#C9B99B" strokeWidth="2" />
        <circle cx="120" cy="92" r="46" fill="#3A3F2A" />
        <g stroke="#E0A128" strokeWidth="9" strokeLinecap="round">
          <path d="M86 98c12-14 24-18 42-18" />
          <path d="M96 112c14-12 30-16 48-14" />
          <path d="M106 82c12-8 26-8 38-4" stroke="#F3EDE4" strokeWidth="5" />
        </g>
        <g fill="#C7BBA9">
          <circle cx="140" cy="104" r="3.5" />
          <circle cx="128" cy="112" r="2.5" />
          <circle cx="152" cy="88" r="2.5" />
        </g>
      </svg>
    );
  }
  if (kind === 'lamb') {
    return (
      <svg viewBox="0 0 240 180" aria-hidden="true" focusable="false">
        <rect width="240" height="180" fill="#1D1B16" />
        <ellipse cx="120" cy="96" rx="82" ry="52" fill="#2B2E21" stroke="#C9B99B" strokeWidth="2" />
        <ellipse cx="120" cy="94" rx="58" ry="34" fill="#3A3F2A" />
        <path d="M84 100c10-20 40-30 72-20-4 22-22 36-48 34-14-1-22-6-24-14Z" fill="#7A4326" />
        <path d="M96 96c10-12 28-18 48-14" fill="none" stroke="#E0A128" strokeWidth="3" strokeLinecap="round" />
        <path d="M118 116c10 6 22 8 34 4" fill="none" stroke="#4A7A4E" strokeWidth="4" strokeLinecap="round" />
        <g fill="#7DA36F">
          <circle cx="160" cy="112" r="3" />
          <circle cx="148" cy="120" r="2.4" />
          <circle cx="172" cy="100" r="2.2" />
        </g>
      </svg>
    );
  }
  if (kind === 'custard') {
    return (
      <svg viewBox="0 0 240 180" aria-hidden="true" focusable="false">
        <rect width="240" height="180" fill="#24271C" />
        <ellipse cx="120" cy="128" rx="68" ry="24" fill="#12100E" opacity="0.6" />
        <path d="M72 96h96l-10 34c-2 8-12 14-38 14s-36-6-38-14l-10-34Z" fill="#2B2E21" stroke="#C9B99B" strokeWidth="2" />
        <ellipse cx="120" cy="96" rx="48" ry="18" fill="#F6C453" />
        <ellipse cx="120" cy="94" rx="36" ry="11" fill="#E0A128" />
        <path d="M108 92c6-4 18-4 24 0" fill="none" stroke="#F3EDE4" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M150 70l22-14" stroke="#E0A128" strokeWidth="4" strokeLinecap="round" />
        <circle cx="174" cy="54" r="7" fill="#F3EDE4" />
        <circle cx="120" cy="44" r="1.8" fill="#E0A128" />
        <circle cx="92" cy="58" r="2.2" fill="#E0A128" />
        <circle cx="146" cy="56" r="1.6" fill="#E0A128" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 180" aria-hidden="true" focusable="false">
      <rect width="240" height="180" fill="#1B1914" />
      <ellipse cx="116" cy="108" rx="84" ry="40" fill="#2B2E21" stroke="#C9B99B" strokeWidth="2" />
      <path d="M62 106c8-38 34-58 60-58 22 0 38 16 42 42 3 16-6 28-26 32-26 5-58 2-76-16Z" fill="#E0A128" />
      <path d="M84 88c10-14 26-22 44-22" fill="none" stroke="#7A4326" strokeWidth="4" strokeLinecap="round" />
      <path d="M78 106c10-6 22-8 36-6" fill="none" stroke="#C9B99B" strokeWidth="3" strokeLinecap="round" />
      <g fill="#3A3F2A">
        <circle cx="100" cy="70" r="4" />
        <circle cx="136" cy="72" r="3" />
        <circle cx="112" cy="60" r="2.5" />
      </g>
    </svg>
  );
}

type ReservationForm = { name: string; date: string; time: string; party: string };
type FormErrors = Partial<Record<keyof ReservationForm, string>>;

const emptyForm: ReservationForm = { name: '', date: '', time: '', party: '' };

export default function SaffronPage() {
  useDocumentMeta(
    'Saffron · Showcase demo',
    'Saffron is a fictional wood-fired bistro site demo with a sample menu, hours and a demo reservation form.'
  );

  const [activeCategory, setActiveCategory] = useState<CategoryId>('small-plates');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [form, setForm] = useState<ReservationForm>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState<ReservationForm | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    if (confirmed) statusRef.current?.focus();
  }, [confirmed]);

  const currentCategory = menuCategories.find((category) => category.id === activeCategory) ?? menuCategories[0];

  const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % menuCategories.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + menuCategories.length) % menuCategories.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = menuCategories.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const nextCategory = menuCategories[nextIndex];
    setActiveCategory(nextCategory.id);
    tabRefs.current[nextCategory.id]?.focus();
  };

  const updateField = (field: keyof ReservationForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Enter your name.';
    if (!form.date) nextErrors.date = 'Choose a date.';
    if (!form.time) nextErrors.time = 'Choose a time.';
    if (!form.party) nextErrors.party = 'Choose a party size.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setConfirmed(null);
      return;
    }
    setConfirmed({ ...form, name: form.name.trim() });
  };

  const resetReservation = () => {
    setConfirmed(null);
    setForm(emptyForm);
    setErrors({});
    window.requestAnimationFrame(() => nameInputRef.current?.focus());
  };

  const navLinks = [
    { label: 'Story', href: '#saffron-story' },
    { label: 'Menu', href: '#saffron-menu' },
    { label: 'Visit', href: '#saffron-visit' },
    { label: 'Gallery', href: '#saffron-gallery' },
  ];

  const partyLabel = confirmed
    ? `${confirmed.party} ${confirmed.party === '1' ? 'guest' : 'guests'}`
    : '';

  return (
    <div className="demo demo-saffron" id="saffron-top">
      <a className="saffron-skip" href="#saffron-main">
        Skip to content
      </a>

      <header className="saffron-header">
        <div className="saffron-wrap saffron-header__inner">
          <a className="saffron-logo" href="#saffron-top" aria-label="Saffron home">
            <FlameMark className="saffron-logo__mark" />
            <span className="saffron-logo__text">
              <span className="saffron-logo__name">Saffron</span>
              <span className="saffron-logo__sub">Wood-fired bistro</span>
            </span>
          </a>
          <nav className="saffron-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="saffron-header__actions">
            <a className="saffron-btn saffron-btn--saffron saffron-btn--small" href="#saffron-reserve">
              Reserve a table
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="saffron-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="saffron-mobile-nav"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true" className={menuOpen ? 'is-open' : undefined}>
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav id="saffron-mobile-nav" className="saffron-mobile" aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a
              className="saffron-btn saffron-btn--saffron"
              href="#saffron-reserve"
              onClick={() => setMenuOpen(false)}
            >
              Reserve a table
            </a>
          </nav>
        ) : null}
      </header>

      <main id="saffron-main">
        <section className="saffron-hero" aria-labelledby="saffron-title">
          <div className="saffron-wrap saffron-hero__inner">
            <div className="saffron-hero__copy">
              <p className="saffron-eyebrow">A fictional bistro in Port Alder</p>
              <h1 id="saffron-title">
                Cooked over <em>embers</em>, poured by candlelight.
              </h1>
              <p className="saffron-hero__lede">
                Saffron is a small wood-fired kitchen with one oven, a short menu and a long table.
                Everything is cooked over oak and almond wood, from the first flatbread to the
                last spoon of honey custard.
              </p>
              <div className="saffron-hero__actions">
                <a className="saffron-btn saffron-btn--saffron" href="#saffron-reserve">
                  Reserve a table
                </a>
                <a className="saffron-btn saffron-btn--outline" href="#saffron-menu">
                  Read the menu
                </a>
              </div>
              <dl className="saffron-hero__facts">
                <div>
                  <dt>Dinner</dt>
                  <dd>Tuesday to Sunday</dd>
                </div>
                <div>
                  <dt>Address</dt>
                  <dd>14 Ember Lane, Port Alder (fictional)</dd>
                </div>
              </dl>
            </div>
            <div className="saffron-hero__art">
              <Photo
                id="saffron/hero"
                className="saffron-oven"
                alt="A rustic pizza on a peel in front of a glowing wood-fired oven with flames behind"
                sizes="(min-width: 921px) 44vw, (min-width: 520px) 400px, 100vw"
                loading="eager"
                fetchPriority="high"
              />
              <p className="saffron-hero__caption">
                A pizza going into the oven at Saffron, oak coals glowing behind. Stock photograph
                for this demo.
              </p>
            </div>
          </div>
        </section>

        <section className="saffron-story" id="saffron-story" aria-labelledby="saffron-story-title">
          <div className="saffron-wrap saffron-story__grid">
            <div className="saffron-story__text">
              <p className="saffron-eyebrow">Our story</p>
              <h2 id="saffron-story-title">A room built around the fire.</h2>
              <p className="saffron-story__dropcap">
                We took a former boat workshop on Ember Lane, kept its wide timber floor and built
                one brick oven in the middle of the room. Twenty-four seats face it. There is no
                gas range, no fryer and no hurry.
              </p>
              <p>
                The menu changes with what the market brings on Tuesday morning and with whatever
                the embers do that evening. Sometimes a dish is gone by nine. We think that is part
                of the pleasure. This entire restaurant, its chef and its street are invented for
                this showcase demo.
              </p>
            </div>
            <aside className="saffron-story__card" aria-label="A note from the kitchen">
              <p className="saffron-story__quote">
                “We cook with oak, almond wood and whatever the market gives us that morning.
                If the fire is good, we do very little to the food.”
              </p>
              <p className="saffron-story__byline">
                Ilse Marchetti, chef and co-owner <span>(fictional)</span>
              </p>
              <dl className="saffron-story__facts">
                <div>
                  <dt>Seats</dt>
                  <dd>24, plus four at the oven</dd>
                </div>
                <div>
                  <dt>Fire</dt>
                  <dd>Oak and almond wood</dd>
                </div>
                <div>
                  <dt>Menu</dt>
                  <dd>Rewritten each week</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="saffron-menu" id="saffron-menu" aria-labelledby="saffron-menu-title">
          <div className="saffron-wrap">
            <div className="saffron-menu__head">
              <div>
                <p className="saffron-eyebrow">Sample menu</p>
                <h2 id="saffron-menu-title">From the fire, tonight.</h2>
              </div>
              <p className="saffron-menu__note">
                Fictional dishes and prices for display. Ask about allergies in real life, not in
                this demo.
              </p>
            </div>

            <div className="saffron-tabs" role="tablist" aria-label="Menu categories">
              {menuCategories.map((category, index) => {
                const selected = category.id === activeCategory;
                return (
                  <button
                    key={category.id}
                    ref={(node) => {
                      tabRefs.current[category.id] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`saffron-tab-${category.id}`}
                    aria-selected={selected}
                    aria-controls={`saffron-panel-${category.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveCategory(category.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div
              className="saffron-menu__panel"
              role="tabpanel"
              id={`saffron-panel-${currentCategory.id}`}
              aria-labelledby={`saffron-tab-${currentCategory.id}`}
              tabIndex={0}
            >
              <div className="saffron-menu__panel-aside">
                <p className="saffron-menu__category-note">{currentCategory.note}</p>
                <DishArt kind={activeCategory === 'small-plates' ? 'leeks' : activeCategory === 'wood-fired' ? 'lamb' : 'custard'} />
              </div>
              <ul className="saffron-dishes">
                {currentCategory.dishes.map((dish) => (
                  <li key={dish.name} className="saffron-dish">
                    <div className="saffron-dish__row">
                      <h3>{dish.name}</h3>
                      <span className="saffron-dish__leader" aria-hidden="true" />
                      <span className="saffron-dish__price">{`$${dish.price}`}</span>
                    </div>
                    <p>{dish.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="saffron-visit" id="saffron-visit" aria-labelledby="saffron-visit-title">
          <div className="saffron-wrap saffron-visit__grid">
            <div className="saffron-visit__info">
              <p className="saffron-eyebrow">Hours and location</p>
              <h2 id="saffron-visit-title">Find us at the end of Ember Lane.</h2>
              <dl className="saffron-hours">
                {hours.map((row) => (
                  <div key={row.days}>
                    <dt>{row.days}</dt>
                    <dd>{row.time}</dd>
                  </div>
                ))}
              </dl>
              <div className="saffron-location">
                <div>
                  <h3>Address</h3>
                  <p>
                    14 Ember Lane
                    <br />
                    Port Alder, Old Harbour Quarter
                    <br />
                    (a fictional address)
                  </p>
                </div>
                <svg className="saffron-map" viewBox="0 0 260 170" role="img" aria-label="Stylised map showing Saffron on Ember Lane by the harbour">
                  <rect width="260" height="170" rx="14" fill="#22251B" />
                  <path d="M0 128c44-10 74 8 112-2s72-34 148-24v68H0v-42Z" fill="#2B3A3B" />
                  <g stroke="#3A3F2A" strokeWidth="2" fill="none">
                    <path d="M14 40h232" />
                    <path d="M180 0v170" />
                    <path d="M48 0l22 170" />
                    <path d="M0 84h190" />
                    <path d="M96 0l10 128" />
                  </g>
                  <path d="M60 96 150 58" stroke="#E0A128" strokeWidth="2.5" strokeDasharray="5 5" fill="none" />
                  <circle cx="150" cy="58" r="12" fill="#E0A128" />
                  <circle cx="150" cy="58" r="4.5" fill="#191614" />
                  <text x="168" y="54" fill="#F3EDE4" fontSize="11" fontFamily="Work Sans, sans-serif" fontWeight="500">
                    Saffron
                  </text>
                  <text x="168" y="68" fill="#C7BBA9" fontSize="9" fontFamily="Work Sans, sans-serif">
                    Ember Lane
                  </text>
                </svg>
              </div>
            </div>

            <div className="saffron-reserve" id="saffron-reserve">
              <p className="saffron-eyebrow">Reservations</p>
              <h2>Request a table.</h2>
              <p className="saffron-reserve__intro">
                Tables are held for fifteen minutes. Parties of seven or eight sit at the long
                table beside the oven. This is a demo form: nothing is sent anywhere.
              </p>

              {confirmed ? (
                <div className="saffron-confirm">
                  <div className="saffron-confirm__body" role="status" ref={statusRef} tabIndex={-1}>
                    <p className="saffron-confirm__kicker">Request received (demo)</p>
                    <h3>Thank you, {confirmed.name}.</h3>
                    <p>Here is the table you asked for:</p>
                    <dl className="saffron-confirm__list">
                      <div>
                        <dt>Name</dt>
                        <dd>{confirmed.name}</dd>
                      </div>
                      <div>
                        <dt>Date</dt>
                        <dd>{confirmed.date}</dd>
                      </div>
                      <div>
                        <dt>Time</dt>
                        <dd>{confirmed.time}</dd>
                      </div>
                      <div>
                        <dt>Party</dt>
                        <dd>{partyLabel}</dd>
                      </div>
                    </dl>
                    <p className="saffron-confirm__note">
                      Demo reservation only, no table is actually booked.
                    </p>
                  </div>
                  <button type="button" className="saffron-btn saffron-btn--outline" onClick={resetReservation}>
                    Make another reservation
                  </button>
                </div>
              ) : (
                <form className="saffron-form" onSubmit={handleSubmit} noValidate>
                  <div className="saffron-field">
                    <label htmlFor="saffron-name">Name</label>
                    <input
                      ref={nameInputRef}
                      id="saffron-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Who is the table for?"
                      value={form.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? 'saffron-name-error' : undefined}
                    />
                    {errors.name ? (
                      <p className="saffron-error" id="saffron-name-error" role="alert">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div className="saffron-form__row">
                    <div className="saffron-field">
                      <label htmlFor="saffron-date">Date</label>
                      <input
                        id="saffron-date"
                        name="date"
                        type="date"
                        value={form.date}
                        onChange={(event) => updateField('date', event.target.value)}
                        aria-invalid={errors.date ? 'true' : undefined}
                        aria-describedby={errors.date ? 'saffron-date-error' : undefined}
                      />
                      {errors.date ? (
                        <p className="saffron-error" id="saffron-date-error" role="alert">
                          {errors.date}
                        </p>
                      ) : null}
                    </div>

                    <div className="saffron-field">
                      <label htmlFor="saffron-time">Time</label>
                      <select
                        id="saffron-time"
                        name="time"
                        value={form.time}
                        onChange={(event) => updateField('time', event.target.value)}
                        aria-invalid={errors.time ? 'true' : undefined}
                        aria-describedby={errors.time ? 'saffron-time-error' : undefined}
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time ? (
                        <p className="saffron-error" id="saffron-time-error" role="alert">
                          {errors.time}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="saffron-field">
                    <label htmlFor="saffron-party">Party size</label>
                    <select
                      id="saffron-party"
                      name="party"
                      value={form.party}
                      onChange={(event) => updateField('party', event.target.value)}
                      aria-invalid={errors.party ? 'true' : undefined}
                      aria-describedby={errors.party ? 'saffron-party-error' : undefined}
                    >
                      <option value="">How many guests?</option>
                      {partySizes.map((size) => (
                        <option key={size} value={String(size)}>
                          {size} {size === 1 ? 'guest' : 'guests'}
                        </option>
                      ))}
                    </select>
                    {errors.party ? (
                      <p className="saffron-error" id="saffron-party-error" role="alert">
                        {errors.party}
                      </p>
                    ) : null}
                  </div>

                  <button type="submit" className="saffron-btn saffron-btn--saffron saffron-btn--wide">
                    Request reservation
                  </button>
                  <p className="saffron-form__note">
                    Demo only: this form checks your entries locally and books nothing.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="saffron-gallery" id="saffron-gallery" aria-labelledby="saffron-gallery-title">
          <div className="saffron-wrap">
            <div className="saffron-gallery__head">
              <div>
                <p className="saffron-eyebrow">From the pass</p>
                <h2 id="saffron-gallery-title">Plates that leave the oven.</h2>
              </div>
              <p>Six photographs from the pass and the dining room, chosen for the sample menu.</p>
            </div>
            <ul className="saffron-gallery__grid">
              {galleryDishes.map((dish) => (
                <li key={dish.name} className="saffron-plate">
                  <Photo
                    id={dish.photo}
                    className="saffron-plate__photo"
                    alt={dish.alt}
                    sizes="(max-width: 520px) 100vw, (max-width: 900px) 50vw, 25vw"
                    loading="lazy"
                  />
                  <div className="saffron-plate__caption">
                    <h3>{dish.name}</h3>
                    <p>{dish.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="saffron-footer">
        <div className="saffron-wrap saffron-footer__grid">
          <div className="saffron-footer__brand">
            <a className="saffron-logo" href="#saffron-top" aria-label="Saffron home">
              <FlameMark className="saffron-logo__mark" />
              <span className="saffron-logo__text">
                <span className="saffron-logo__name">Saffron</span>
                <span className="saffron-logo__sub">Wood-fired bistro</span>
              </span>
            </a>
            <p>
              A fictional neighbourhood bistro in Port Alder, cooking over oak and almond wood
              Tuesday to Sunday. Built as a showcase demo for this studio site.
            </p>
          </div>
          <div className="saffron-footer__col">
            <h2>Visit</h2>
            <p>
              14 Ember Lane
              <br />
              Port Alder, Old Harbour Quarter
              <br />
              (fictional address)
            </p>
            <p>hello@saffron.demo</p>
          </div>
          <div className="saffron-footer__col">
            <h2>Explore</h2>
            <a href="#saffron-story">Our story</a>
            <a href="#saffron-menu">Sample menu</a>
            <a href="#saffron-visit">Hours and location</a>
            <a href="#saffron-reserve">Reservations</a>
            <a href="#saffron-gallery">Gallery</a>
          </div>
        </div>
        <div className="saffron-wrap saffron-footer__base">
          <span>© 2026 Saffron demo</span>
          <span>Fictional restaurant, menu and staff. No real bookings are taken.</span>
        </div>
      </footer>
    </div>
  );
}
