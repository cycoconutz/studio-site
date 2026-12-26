import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import { Photo } from '../../lib/photo';
import type { PhotoKey } from '../../photos';
import '@fontsource/anton/400.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import './demo.css';
import {
  CLASSES,
  CLASS_TYPES,
  DAYS,
  INSTRUCTORS,
  NEXT_CLASS_ID,
  PASSES,
  getClassById,
  getInstructor,
  type ClassType,
  type StudioClass,
} from './data';

type TypeFilter = 'All' | ClassType;

function spotsLeftFor(item: StudioClass, bookedIds: string[]): number {
  return item.spots - (bookedIds.includes(item.id) ? 1 : 0);
}

function classPhotoFor(type: ClassType): { id: PhotoKey; alt: string } | null {
  if (type === 'Yoga') {
    return {
      id: 'tempo/class-yoga',
      alt: 'Standing yoga pose on lakeside rocks under an open sky',
    };
  }
  if (type === 'Strength' || type === 'HIIT') {
    return {
      id: 'tempo/class-strength',
      alt: 'Bodyweight lunge stretch on outdoor stone steps',
    };
  }
  return null;
}

export default function TempoPage() {
  useDocumentMeta(
    'Tempo · Showcase demo',
    'Tempo fitness studio demo: weekly class timetable, instructor filters and a working local booking flow.'
  );

  const [typeFilter, setTypeFilter] = useState<TypeFilter>('All');
  const [instructorFilter, setInstructorFilter] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [bookedIds, setBookedIds] = useState<string[]>([]);
  const [bookingMessage, setBookingMessage] = useState<string>('');
  const [listMessage, setListMessage] = useState<string>('');
  const [passNotice, setPassNotice] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const nextClass = getClassById(NEXT_CLASS_ID) ?? CLASSES[0];
  const nextInstructor = getInstructor(nextClass.instructorId);

  const filteredClasses = useMemo(
    () =>
      CLASSES.filter((item) => {
        const matchesType = typeFilter === 'All' || item.type === typeFilter;
        const matchesInstructor = instructorFilter === 'all' || item.instructorId === instructorFilter;
        return matchesType && matchesInstructor;
      }),
    [typeFilter, instructorFilter]
  );

  const bookedClasses = useMemo(
    () => CLASSES.filter((item) => bookedIds.includes(item.id)),
    [bookedIds]
  );

  const selectedClass = selectedId ? getClassById(selectedId) : undefined;
  const selectedInstructor = selectedClass ? getInstructor(selectedClass.instructorId) : null;
  const selectedPhoto = selectedClass ? classPhotoFor(selectedClass.type) : null;
  const selectedSpots = selectedClass ? spotsLeftFor(selectedClass, bookedIds) : 0;
  const selectedBooked = selectedClass ? bookedIds.includes(selectedClass.id) : false;

  const closeDialog = useCallback(() => {
    setSelectedId(null);
    setBookingMessage('');
    const trigger = lastTriggerRef.current;
    if (trigger) {
      trigger.focus();
    }
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDialog();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [closeDialog, selectedId]);

  // Focus the dialog close button when a class detail panel opens.
  useEffect(() => {
    if (selectedId) {
      closeButtonRef.current?.focus();
    }
  }, [selectedId]);

  const openClass = (classId: string, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setSelectedId(classId);
    setBookingMessage('');
  };

  const toggleBooking = (classId: string) => {
    setListMessage('');
    if (bookedIds.includes(classId)) {
      setBookedIds((ids) => ids.filter((id) => id !== classId));
      setBookingMessage('Booking cancelled. Spot released.');
    } else {
      setBookedIds((ids) => [...ids, classId]);
      setBookingMessage('Spot reserved. Added to My bookings.');
    }
  };

  const cancelBooking = (classId: string) => {
    setBookedIds((ids) => ids.filter((id) => id !== classId));
    setListMessage('Booking cancelled. Spot released.');
  };

  const resetFilters = () => {
    setTypeFilter('All');
    setInstructorFilter('all');
  };

  const handleDialogKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const container = dialogRef.current;
    if (!container) return;
    const focusable = Array.from(
      container.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
    ).filter((element) => element.getAttribute('aria-hidden') !== 'true');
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
  };

  const nextSpots = spotsLeftFor(nextClass, bookedIds);

  return (
    <div className="demo demo-tempo">
      <header className="tempo-header">
        <div className="tempo-nav">
          <a className="tempo-brand" href="#tempo-top" aria-label="Tempo home">
            <span className="tempo-brand__mark" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <rect x="2" y="2" width="28" height="28" rx="4" fill="#1F4BFF" />
                <path d="M9 10h14M16 10v13" fill="none" stroke="#FFD23F" strokeWidth="4" strokeLinecap="square" />
              </svg>
            </span>
            <h1 className="tempo-brand__name">Tempo</h1>
          </a>

          <nav className="tempo-nav__links" aria-label="Tempo sections">
            <a href="#tempo-timetable">Timetable</a>
            <a href="#tempo-coaches">Coaches</a>
            <a href="#tempo-passes">Passes</a>
          </nav>

          <a className="tempo-nav__cta" href="#tempo-bookings">
            My bookings
            <span className="tempo-nav__count">{bookedIds.length}</span>
          </a>
        </div>
      </header>

      <main className="tempo-main">
        <section className="tempo-hero" id="tempo-top" aria-labelledby="tempo-hero-headline">
          <div className="tempo-hero__copy">
            <p className="tempo-kicker tempo-kicker--tag">Fictional studio · Demo booking</p>
            <p id="tempo-hero-headline" className="tempo-hero__headline">
              Book the work.
              <span>Own the week.</span>
            </p>
            <p className="tempo-hero__sub">
              A neighborhood fitness studio with twenty-six classes a week across strength, HIIT,
              yoga and cycle. Filter the timetable, open a class and save a spot. Every booking in
              this demo lives in the browser tab only.
            </p>
            <div className="tempo-hero__actions">
              <a className="tempo-btn tempo-btn--primary" href="#tempo-timetable">
                View timetable
              </a>
              <a className="tempo-btn tempo-btn--outline" href="#tempo-passes">
                See passes
              </a>
            </div>
            <dl className="tempo-hero__stats">
              <div>
                <dt>Weekly classes</dt>
                <dd>{CLASSES.length}</dd>
              </div>
              <div>
                <dt>Coaches</dt>
                <dd>{INSTRUCTORS.length}</dd>
              </div>
              <div>
                <dt>Days open</dt>
                <dd>7</dd>
              </div>
            </dl>
          </div>

          <div className="tempo-hero__aside">
            <Photo
              id="tempo/hero"
              className="tempo-hero__art"
              alt="Lifter raising a dumbbell in warm sunlit gym light"
              sizes="(max-width: 900px) 90vw, 430px"
              loading="eager"
              fetchPriority="high"
            />

            <article className="tempo-next" aria-labelledby="tempo-next-title">
              <div className="tempo-next__top">
                <span className="tempo-next__tag">Next up</span>
                <span className="tempo-next__when">
                  {nextClass.day} · {nextClass.time}
                </span>
              </div>
              <h2 id="tempo-next-title" className="tempo-next__title">
                {nextClass.title}
              </h2>
              <p className="tempo-next__meta">
                {nextClass.type} · {nextInstructor.name} · {nextClass.duration} min
              </p>
              <p className="tempo-next__spots">{nextSpots} spots left in this demo class</p>
              <button
                type="button"
                className="tempo-btn tempo-btn--ink tempo-next__btn"
                onClick={(event) => openClass(nextClass.id, event.currentTarget)}
              >
                Open next class details
              </button>
            </article>
          </div>
        </section>

        <div className="tempo-band" aria-hidden="true">
          <div className="tempo-band__track">
            {[0, 1].map((group) => (
              <div className="tempo-band__group" key={group}>
                <span>Strength</span>
                <span className="tempo-band__slash">/</span>
                <span>HIIT</span>
                <span className="tempo-band__slash">/</span>
                <span>Yoga</span>
                <span className="tempo-band__slash">/</span>
                <span>Cycle</span>
                <span className="tempo-band__slash">/</span>
                <span>Book your spot</span>
                <span className="tempo-band__slash">/</span>
              </div>
            ))}
          </div>
        </div>

        <section
          className="tempo-section tempo-timetable"
          id="tempo-timetable"
          aria-labelledby="tempo-timetable-title"
        >
          <div className="tempo-section__head">
            <div>
              <p className="tempo-kicker">Weekly schedule</p>
              <h2 id="tempo-timetable-title" className="tempo-h2">
                Pick your week
              </h2>
              <p className="tempo-section__sub">
                Filter by class type or coach, then open a class to see the details and reserve a
                spot.
              </p>
            </div>
            <p className="tempo-results" role="status">
              Showing {filteredClasses.length} of {CLASSES.length} classes
            </p>
          </div>

          <div className="tempo-filters">
            <div className="tempo-chips" role="group" aria-label="Class type">
              <button
                type="button"
                className="tempo-chip"
                aria-pressed={typeFilter === 'All'}
                onClick={() => setTypeFilter('All')}
              >
                All classes
                <span className="tempo-chip__count" aria-hidden="true">
                  {CLASSES.length}
                </span>
              </button>
              {CLASS_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className="tempo-chip"
                  aria-pressed={typeFilter === type}
                  onClick={() => setTypeFilter(type)}
                >
                  {type}
                  <span className="tempo-chip__count" aria-hidden="true">
                    {CLASSES.filter((item) => item.type === type).length}
                  </span>
                </button>
              ))}
            </div>

            <label className="tempo-select">
              <span className="tempo-select__label">Instructor</span>
              <select
                className="tempo-select__field"
                value={instructorFilter}
                onChange={(event) => setInstructorFilter(event.target.value)}
              >
                <option value="all">All instructors</option>
                {INSTRUCTORS.map((instructor) => (
                  <option key={instructor.id} value={instructor.id}>
                    {instructor.name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {filteredClasses.length === 0 ? (
            <div className="tempo-empty tempo-empty--timetable">
              <p className="tempo-empty__title">No classes match these filters.</p>
              <p className="tempo-empty__text">Try another class type or instructor.</p>
              <button type="button" className="tempo-btn tempo-btn--primary" onClick={resetFilters}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="tempo-week">
              {DAYS.map((day) => {
                const dayClasses = filteredClasses.filter((item) => item.day === day.key);
                return (
                  <div className="tempo-day" key={day.key} data-testid={`day-${day.key}`}>
                    <div className="tempo-day__head">
                      <span className="tempo-day__short">{day.label}</span>
                      <span className="tempo-day__long">{day.long}</span>
                    </div>
                    <div className="tempo-day__list">
                      {dayClasses.length === 0 ? (
                        <p className="tempo-day__none">No classes</p>
                      ) : (
                        dayClasses.map((item) => {
                          const instructor = getInstructor(item.instructorId);
                          const isBooked = bookedIds.includes(item.id);
                          const spotsLeft = spotsLeftFor(item, bookedIds);
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`tempo-class tempo-class--${item.type.toLowerCase()}${
                                isBooked ? ' tempo-class--booked' : ''
                              }`}
                              aria-label={`${item.time} ${item.title}, ${item.type} with ${instructor.name}${
                                isBooked ? ', booked' : ''
                              }`}
                              onClick={(event) => openClass(item.id, event.currentTarget)}
                            >
                              <span className="tempo-class__top">
                                <span className="tempo-class__time">{item.time}</span>
                                <span className="tempo-class__type">{item.type}</span>
                              </span>
                              <span className="tempo-class__title">{item.title}</span>
                              <span className="tempo-class__coach">{instructor.name}</span>
                              <span className="tempo-class__foot">
                                <span>{item.duration} min</span>
                                <span>{isBooked ? 'Booked' : `${spotsLeft} spots`}</span>
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section
          className="tempo-section tempo-bookings"
          id="tempo-bookings"
          aria-labelledby="tempo-bookings-title"
        >
          <div className="tempo-section__head">
            <div>
              <p className="tempo-kicker">Your week</p>
              <h2 id="tempo-bookings-title" className="tempo-h2">
                My bookings
              </h2>
            </div>
            <p className="tempo-bookings__count">
              <span data-testid="bookings-count">{bookedClasses.length}</span> booked
            </p>
          </div>

          <p className="tempo-bookings__feedback" role="status">
            {listMessage}
          </p>

          {bookedClasses.length === 0 ? (
            <p className="tempo-bookings__empty">No classes booked yet.</p>
          ) : (
            <ul className="tempo-bookings__list">
              {bookedClasses.map((item) => {
                const instructor = getInstructor(item.instructorId);
                const day = DAYS.find((entry) => entry.key === item.day);
                return (
                  <li key={item.id} className="tempo-booking">
                    <span className={`tempo-booking__badge tempo-booking__badge--${item.type.toLowerCase()}`}>
                      {item.day} · {item.time}
                    </span>
                    <div className="tempo-booking__main">
                      <p className="tempo-booking__title">{item.title}</p>
                      <p className="tempo-booking__meta">
                        {item.type} · {instructor.name} · {day ? day.long : item.day} · {item.room}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="tempo-booking__cancel"
                      aria-label={`Cancel ${item.title} on ${item.day} at ${item.time}`}
                      onClick={() => cancelBooking(item.id)}
                    >
                      Cancel
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section
          className="tempo-section tempo-coaches"
          id="tempo-coaches"
          aria-labelledby="tempo-coaches-title"
        >
          <div className="tempo-section__head">
            <div>
              <p className="tempo-kicker">The crew</p>
              <h2 id="tempo-coaches-title" className="tempo-h2">
                Coaches who cue you up
              </h2>
              <p className="tempo-section__sub">
                Four fictional coaches, each leading one discipline every week.
              </p>
            </div>
          </div>

          <ul className="tempo-coach-grid">
            {INSTRUCTORS.map((instructor) => {
              const classCount = CLASSES.filter((item) => item.instructorId === instructor.id).length;
              return (
                <li key={instructor.id} className={`tempo-coach tempo-coach--${instructor.accent}`}>
                  {instructor.photo ? (
                    <div className="tempo-coach__plate tempo-coach__plate--photo">
                      <Photo
                        id={instructor.photo.id}
                        alt={instructor.photo.alt}
                        className="tempo-coach__photo"
                        sizes="(min-width: 1180px) 24vw, (min-width: 600px) 46vw, 92vw"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="tempo-coach__plate" aria-hidden="true">
                      <span className="tempo-coach__initials">{instructor.initials}</span>
                      <span className="tempo-coach__ring" />
                    </div>
                  )}
                  <div className="tempo-coach__body">
                    <p className="tempo-coach__role">{instructor.role}</p>
                    <h3 className="tempo-coach__name">{instructor.name}</h3>
                    <p className="tempo-coach__bio">{instructor.bio}</p>
                    <p className="tempo-coach__meta">
                      {instructor.focus.join(' · ')} · {classCount} classes / week
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section
          className="tempo-section tempo-passes"
          id="tempo-passes"
          aria-labelledby="tempo-passes-title"
        >
          <div className="tempo-section__head">
            <div>
              <p className="tempo-kicker">Passes</p>
              <h2 id="tempo-passes-title" className="tempo-h2">
                Pick a pass, keep moving
              </h2>
              <p className="tempo-section__sub">
                Demo pricing in USD. Choosing a pass shows a notice; nothing is charged.
              </p>
            </div>
          </div>

          <ul className="tempo-pass-grid">
            {PASSES.map((pass) => (
              <li
                key={pass.id}
                className={`tempo-pass${pass.featured ? ' tempo-pass--featured' : ''}`}
              >
                <div className="tempo-pass__head">
                  <h3 className="tempo-pass__name">{pass.name}</h3>
                  {pass.featured ? <span className="tempo-pass__tag">Most flexible</span> : null}
                </div>
                <p className="tempo-pass__price">
                  <span className="tempo-pass__amount">${pass.price}</span>
                  <span className="tempo-pass__cadence">{pass.cadence}</span>
                </p>
                <p className="tempo-pass__desc">{pass.description}</p>
                <ul className="tempo-pass__features">
                  {pass.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`tempo-btn ${
                    pass.featured ? 'tempo-btn--yellow' : 'tempo-btn--outline'
                  } tempo-pass__btn`}
                  onClick={() => setPassNotice(pass.name)}
                >
                  Choose {pass.name}
                </button>
              </li>
            ))}
          </ul>

          {passNotice ? (
            <p className="tempo-pass-notice" role="status" data-testid="pass-notice">
              Demo studio: pass checkout is not connected. Selected pass: {passNotice}.
            </p>
          ) : null}
        </section>
      </main>

      <footer className="tempo-footer">
        <div className="tempo-footer__inner">
          <div className="tempo-footer__brand">
            <p className="tempo-footer__word">Tempo</p>
            <p className="tempo-footer__tagline">Move with intent. Book with ease.</p>
          </div>
          <nav className="tempo-footer__nav" aria-label="Footer">
            <a href="#tempo-timetable">Timetable</a>
            <a href="#tempo-coaches">Coaches</a>
            <a href="#tempo-passes">Passes</a>
            <a href="#tempo-bookings">My bookings</a>
          </nav>
          <p className="tempo-footer__note">
            Tempo is a fictional studio created for this showcase demo. Schedules, prices and
            bookings are sample content and are not connected to a real business.
          </p>
        </div>
      </footer>

      {selectedClass && selectedInstructor ? (
        <div
          className="tempo-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDialog();
            }
          }}
        >
          <div
            ref={dialogRef}
            className="tempo-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tempo-dialog-title"
            onKeyDown={handleDialogKeyDown}
          >
            <div className={`tempo-dialog__band tempo-dialog__band--${selectedClass.type.toLowerCase()}`}>
              <span className="tempo-dialog__type">{selectedClass.type}</span>
              <button
                ref={closeButtonRef}
                type="button"
                className="tempo-dialog__close"
                aria-label="Close class details"
                onClick={closeDialog}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 3l10 10M13 3 3 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {selectedPhoto ? (
              <div className="tempo-dialog__media">
                <Photo
                  id={selectedPhoto.id}
                  alt={selectedPhoto.alt}
                  className="tempo-dialog__photo"
                  sizes="(max-width: 600px) 96vw, 440px"
                  loading="lazy"
                />
              </div>
            ) : null}

            <div className="tempo-dialog__body">
              <p className="tempo-dialog__when">
                {selectedClass.day} · {selectedClass.time} · {selectedClass.duration} min
              </p>
              <h2 id="tempo-dialog-title" className="tempo-dialog__title">
                {selectedClass.title}
              </h2>
              <p className="tempo-dialog__blurb">{selectedClass.blurb}</p>

              <dl className="tempo-dialog__facts">
                <div>
                  <dt>Coach</dt>
                  <dd>{selectedInstructor.name}</dd>
                </div>
                <div>
                  <dt>Room</dt>
                  <dd>{selectedClass.room}</dd>
                </div>
                <div>
                  <dt>Level</dt>
                  <dd>{selectedClass.level}</dd>
                </div>
                <div>
                  <dt>Spots left</dt>
                  <dd data-testid="dialog-spots">
                    {selectedSpots} {selectedSpots === 1 ? 'spot' : 'spots'} left
                  </dd>
                </div>
              </dl>

              <p className="tempo-dialog__note">
                Demo booking only. Reserving saves a spot in this browser tab and updates My
                bookings.
              </p>

              <div className="tempo-dialog__actions">
                <button
                  type="button"
                  className={`tempo-btn ${
                    selectedBooked ? 'tempo-btn--outline' : 'tempo-btn--primary'
                  }`}
                  onClick={() => toggleBooking(selectedClass.id)}
                >
                  {selectedBooked ? 'Cancel booking' : 'Reserve spot'}
                </button>
              </div>

              <p className="tempo-dialog__status" role="status">
                {bookingMessage}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
