import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent as ReactFocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { Link } from 'react-router-dom';
import { demos } from '../demo-registry';
import { basePath } from '../lib/base';
import { advanceSpring, clamp, nearestStopIndex, rubberband, trackVelocity, type MotionSample } from '../lib/shelf';

const SPRING = { response: 0.42, dampingRatio: 1 };
const DRAG_THRESHOLD = 8;
const WHEEL_SETTLE_MS = 120;

function pad(value: number): string {
  return value.toString().padStart(2, '0');
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        d={direction === 'left' ? 'M10 3.5 5.5 8 10 12.5' : 'M6 3.5 10.5 8 6 12.5'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ShowcaseGallery() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);

  const activeRef = useRef(0);
  const positionRef = useRef(0);
  const velocityRef = useRef(0);
  const stopsRef = useRef<number[]>(demos.map(() => 0));
  const maxRef = useRef(0);
  const reducedRef = useRef(false);
  const frameRef = useRef(0);
  const lastFrameRef = useRef(0);
  const suppressClickRef = useRef(false);
  const wheelSamplesRef = useRef<MotionSample[]>([]);
  const wheelTimerRef = useRef(0);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startPosition: number;
    moved: boolean;
    samples: MotionSample[];
  } | null>(null);

  const stopSpring = useCallback(() => {
    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
    }
    lastFrameRef.current = 0;
  }, []);

  /** Paint the track from the live position, resisting past either edge. */
  const paint = useCallback((position: number) => {
    const track = trackRef.current;
    if (!track) return;
    const viewport = viewportRef.current;
    const dimension = viewport?.clientWidth || 360;
    const max = maxRef.current;
    let offset: number;
    if (position < 0) {
      offset = rubberband(-position, dimension);
    } else if (position > max) {
      offset = -(max + rubberband(position - max, dimension));
    } else {
      offset = -position;
    }
    track.style.transform = `translate3d(${offset.toFixed(3)}px, 0, 0)`;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;
    const first = cards[0].offsetLeft;
    const stops = cards.map((card) => Math.max(0, card.offsetLeft - first));
    stopsRef.current = stops;
    maxRef.current = stops[stops.length - 1] ?? 0;
    positionRef.current = clamp(positionRef.current, 0, maxRef.current);
    paint(positionRef.current);
  }, [paint]);

  /** Spring the shelf toward a target, starting from the live position and velocity. */
  const runSpring = useCallback(
    (target: number) => {
      stopSpring();
      if (reducedRef.current) {
        positionRef.current = target;
        velocityRef.current = 0;
        paint(target);
        return;
      }
      const tick = (now: number) => {
        const last = lastFrameRef.current || now;
        const dt = (now - last) / 1000;
        lastFrameRef.current = now;
        const next = advanceSpring(
          { position: positionRef.current, velocity: velocityRef.current },
          target,
          dt,
          SPRING
        );
        positionRef.current = next.position;
        velocityRef.current = next.velocity;
        paint(next.position);
        if (next.position === target && next.velocity === 0) {
          frameRef.current = 0;
          lastFrameRef.current = 0;
          return;
        }
        frameRef.current = window.requestAnimationFrame(tick);
      };
      frameRef.current = window.requestAnimationFrame(tick);
    },
    [paint, stopSpring]
  );

  const goTo = useCallback(
    (index: number, initialVelocity?: number) => {
      const total = demos.length;
      const next = clamp(index, 0, total - 1);
      activeRef.current = next;
      setActive(next);
      velocityRef.current = initialVelocity ?? 0;
      const target = stopsRef.current[next] ?? 0;
      runSpring(target);
    },
    [runSpring]
  );

  const settleAt = useCallback(
    (velocity: number) => {
      // Pick the stop nearest to the projected resting point, then hand the
      // release velocity to the spring so there is no seam between drag and settle.
      const index = nearestStopIndex(positionRef.current, velocity, stopsRef.current, {
        reducedMotion: reducedRef.current,
      });
      goTo(index, reducedRef.current ? 0 : velocity);
    },
    [goTo]
  );

  useLayoutEffect(() => {
    measure();
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(() => {
      if (!dragRef.current) measure();
    });
    observer.observe(viewport);
    if (track) {
      for (const card of Array.from(track.children)) observer.observe(card as HTMLElement);
    }
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      reducedRef.current = query.matches;
    };
    sync();
    query.addEventListener?.('change', sync);
    return () => query.removeEventListener?.('change', sync);
  }, []);

  // Horizontal wheel and trackpad gestures move the shelf; vertical scroll stays native.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      stopSpring();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1;
      const next = clamp(positionRef.current + event.deltaX * unit, 0, maxRef.current);
      positionRef.current = next;
      velocityRef.current = 0;
      paint(next);
      wheelSamplesRef.current.push({ position: next, time: performance.now() });
      if (wheelSamplesRef.current.length > 8) wheelSamplesRef.current.shift();
      if (wheelTimerRef.current) window.clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = window.setTimeout(() => {
        const velocity = reducedRef.current ? 0 : trackVelocity(wheelSamplesRef.current);
        wheelSamplesRef.current = [];
        settleAt(velocity);
      }, WHEEL_SETTLE_MS);
    };
    viewport.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      viewport.removeEventListener('wheel', onWheel);
      if (wheelTimerRef.current) window.clearTimeout(wheelTimerRef.current);
    };
  }, [paint, settleAt, stopSpring]);

  useEffect(
    () => () => {
      stopSpring();
      if (wheelTimerRef.current) window.clearTimeout(wheelTimerRef.current);
    },
    [stopSpring]
  );

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    // Arm tracking only. Capturing the pointer here would retarget pointerup (and
    // the click) to the shelf, swallowing clicks on links and buttons inside a card.
    // Grabbing mid-flight freezes the shelf at its presentation value and continues from there.
    stopSpring();
    velocityRef.current = 0;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: positionRef.current,
      moved: false,
      samples: [{ position: positionRef.current, time: event.timeStamp || performance.now() }],
    };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      drag.moved = true;
      stopSpring();
      // Capture only once this is a real drag. Touch pointers are already
      // implicitly captured by the browser, and events bubble to the shelf either way.
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Capture is best-effort; synthetic events and older engines may refuse it.
      }
      // Rebase at the threshold so the shelf does not jump when the drag commits.
      drag.startX = event.clientX;
      drag.startPosition = positionRef.current;
      drag.samples = [{ position: positionRef.current, time: event.timeStamp || performance.now() }];
      setDragging(true);
    }
    const next = drag.startPosition - (event.clientX - drag.startX);
    positionRef.current = next;
    paint(next);
    drag.samples.push({ position: next, time: event.timeStamp || performance.now() });
    if (drag.samples.length > 8) drag.samples.shift();
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore capture release errors.
    }
    if (!drag.moved) {
      // A plain press never captured the pointer, so a link or button under it
      // gets its click and can navigate. If the press froze a moving shelf,
      // resume settling back to the active stop from wherever it stopped.
      goTo(activeRef.current);
      return;
    }
    setDragging(false);
    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);
    // Include the release instant so a pointer that rested before letting go
    // has no velocity left inside the sampling window and snaps from rest.
    const releaseTime = event.timeStamp || performance.now();
    const samples = [...drag.samples, { position: positionRef.current, time: releaseTime }];
    const velocity = cancelled || reducedRef.current ? 0 : trackVelocity(samples);
    settleAt(velocity);
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    let next: number | null = null;
    if (event.key === 'ArrowRight') next = activeRef.current + 1;
    else if (event.key === 'ArrowLeft') next = activeRef.current - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = demos.length - 1;
    if (next === null) return;
    event.preventDefault();
    goTo(next);
  };

  const onFocusCapture = (event: ReactFocusEvent<HTMLElement>) => {
    if (dragRef.current) return;
    const target = event.target as HTMLElement | null;
    const card = target?.closest?.('[data-index]') as HTMLElement | null;
    if (!card) return;
    const index = Number(card.dataset.index);
    if (!Number.isNaN(index) && index !== activeRef.current) goTo(index);
  };

  const count = demos.length;
  const current = demos[active];

  return (
    <section id="work" className="section showcase" aria-labelledby="work-title">
      <div className="section__inner">
        <header className="section-head">
          <div className="section-head__lead">
            <p className="kicker">Live demos</p>
            <h2 id="work-title">Eight live demos. Eight different worlds.</h2>
          </div>
          <p className="section-head__aside">
            Every screen below is a working route, not a screenshot. Drag the shelf, swipe it, or
            open any demo to try the real interactions.
          </p>
        </header>

        <div className="shelf-bar">
          <p className="shelf-count" aria-hidden="true">
            <span className="shelf-count__now">{pad(active + 1)}</span> / {pad(count)}
          </p>
          <div className="shelf-arrows">
            <button
              type="button"
              className="shelf-arrow"
              aria-label="Previous demo"
              aria-disabled={active === 0}
              onClick={() => goTo(active - 1)}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              className="shelf-arrow"
              aria-label="Next demo"
              aria-disabled={active === count - 1}
              onClick={() => goTo(active + 1)}
            >
              <Chevron direction="right" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={viewportRef}
        className="shelf"
        role="region"
        aria-roledescription="carousel"
        aria-label="Live demo showcase"
        data-dragging={dragging ? 'true' : 'false'}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(event) => endDrag(event, false)}
        onPointerCancel={(event) => endDrag(event, true)}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onKeyDown={onKeyDown}
        onFocusCapture={onFocusCapture}
      >
        <div ref={trackRef} className="shelf__track">
          {demos.map((demo, index) => (
            <article
              key={demo.slug}
              className="plate"
              data-index={index}
              data-active={index === active ? 'true' : 'false'}
            >
              <div className="plate__screen">
                <iframe
                  src={`${basePath()}work/${demo.slug}?preview=1`}
                  loading="lazy"
                  scrolling="no"
                  tabIndex={-1}
                  aria-hidden="true"
                  title={`${demo.name} live preview`}
                />
              </div>
              <div className="plate__meta">
                <div className="plate__title-row">
                  <h3>{demo.name}</h3>
                  <span className="plate__service">{demo.service}</span>
                </div>
                <p className="plate__tagline">{demo.tagline}</p>
              </div>
              <Link
                className="plate__link"
                to={`/work/${demo.slug}`}
                aria-label={`Open live demo: ${demo.name}`}
                draggable={false}
              >
                Open live demo
                <Chevron direction="right" />
              </Link>
            </article>
          ))}
        </div>
      </div>

      <div className="section__inner">
        <div className="shelf-footer">
          <div className="shelf-dots" role="group" aria-label="Choose a demo">
            {demos.map((demo, index) => (
              <button
                key={demo.slug}
                type="button"
                className="shelf-dot"
                aria-label={`Show ${demo.name}`}
                aria-current={index === active ? 'true' : undefined}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
          <p className="shelf-hint" aria-hidden="true">
            Drag, swipe or use the arrow keys
          </p>
        </div>
        <p className="visually-hidden" aria-live="polite">
          {`${current.name}, ${active + 1} of ${count}`}
        </p>
      </div>
    </section>
  );
}
