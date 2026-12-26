import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/600.css';
import './demo.css';
import {
  RANGES,
  formatCurrency,
  formatLongDate,
  formatNumber,
  formatShortDate,
  getRangeSummary,
  type OrderStatus,
  type RangeKey,
} from './data';

type SortKey = 'id' | 'customer' | 'amount' | 'date';
type SortDirection = 'ascending' | 'descending';
type StatusTab = 'All' | OrderStatus;

const STATUS_TABS: StatusTab[] = ['All', 'Delivered', 'In transit', 'Delayed', 'Processing'];

const NAV_ITEMS = [
  { label: 'Overview', href: '#pulse-overview', icon: 'grid' },
  { label: 'Revenue', href: '#pulse-revenue', icon: 'trend' },
  { label: 'Order mix', href: '#pulse-mix', icon: 'bars' },
  { label: 'Orders', href: '#pulse-orders', icon: 'table' },
  { label: 'Signals', href: '#pulse-signals', icon: 'pulse' },
] as const;

function NavIcon({ name }: { name: string }) {
  if (name === 'grid') {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <rect x="3" y="3" width="5.5" height="5.5" rx="1" />
        <rect x="11.5" y="3" width="5.5" height="5.5" rx="1" />
        <rect x="3" y="11.5" width="5.5" height="5.5" rx="1" />
        <rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1" />
      </svg>
    );
  }
  if (name === 'trend') {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M3 14.5 7.5 9l3 2.5L17 4.5" fill="none" strokeWidth="1.7" />
        <path d="M12.5 4.5H17V9" fill="none" strokeWidth="1.7" />
      </svg>
    );
  }
  if (name === 'bars') {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M4 16V9M10 16V4M16 16v-5" fill="none" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === 'table') {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <rect x="3" y="4" width="14" height="12" rx="1.5" fill="none" strokeWidth="1.5" />
        <path d="M3 8.5h14M8 4v12" fill="none" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M2.5 10.5h3.2l2-5 4 9 2-4h3.8" fill="none" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function Sparkline({ values }: { values: number[] }) {
  const points = useMemo(() => {
    if (values.length === 0) return '';
    const min = Math.min(...values);
    const max = Math.max(...values);
    const spread = max - min || 1;
    return values
      .map((value, index) => {
        const x = values.length === 1 ? 48 : (index / (values.length - 1)) * 96;
        const y = 27 - ((value - min) / spread) * 22;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [values]);

  return (
    <svg
      className="pulse-kpi__spark"
      viewBox="0 0 96 30"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function compactAxis(value: number): string {
  if (value >= 1000) {
    const thousands = value / 1000;
    return `$${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}k`;
  }
  return `$${value}`;
}

export default function PulsePage() {
  useDocumentMeta(
    'Pulse · Showcase demo',
    'Pulse operations dashboard demo: sample logistics data with range controls, charts and order filters.'
  );

  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
    return window.matchMedia('(min-width: 1000px)').matches;
  });
  const [activeNav, setActiveNav] = useState<string>('Overview');
  const [range, setRange] = useState<RangeKey>('30d');
  const [activePoint, setActivePoint] = useState<number | null>(null);
  const [statusTab, setStatusTab] = useState<StatusTab>('All');
  const [search, setSearch] = useState<string>('');
  const [sort, setSort] = useState<{ key: SortKey; direction: SortDirection }>({
    key: 'date',
    direction: 'descending',
  });

  const toggleRef = useRef<HTMLButtonElement>(null);

  const summary = useMemo(() => getRangeSummary(range), [range]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSidebarOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  const chart = useMemo(() => {
    const points = summary.points;
    const n = points.length;
    const values = points.map((point) => point.revenue);
    const rawMin = Math.min(...values);
    const rawMax = Math.max(...values);
    const spread = Math.max(rawMax - rawMin, 1);
    const yMin = Math.floor((rawMin - spread * 0.15) / 500) * 500;
    const yMax = Math.ceil((rawMax + spread * 0.15) / 500) * 500;
    const span = Math.max(yMax - yMin, 1);
    const ticks = [0, 1, 2, 3].map((step) => yMin + (span * step) / 3);

    const coords = points.map((point, index) => ({
      xPct: ((index + 0.5) / n) * 100,
      yPct: ((yMax - point.revenue) / span) * 100,
      svgX: ((index + 0.5) / n) * 720,
      svgY: ((yMax - point.revenue) / span) * 220,
    }));

    const linePath = coords
      .map((coord, index) => `${index === 0 ? 'M' : 'L'}${coord.svgX.toFixed(1)},${coord.svgY.toFixed(1)}`)
      .join(' ');
    const areaPath = `${linePath} L${coords[n - 1].svgX.toFixed(1)},220 L${coords[0].svgX.toFixed(1)},220 Z`;

    const labelIndices = Array.from(
      new Set([0, Math.round((n - 1) / 3), Math.round(((n - 1) * 2) / 3), n - 1])
    );

    return { coords, linePath, areaPath, ticks, labelIndices };
  }, [summary.points]);

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = summary.orders.filter((order) => {
      if (statusTab !== 'All' && order.status !== statusTab) return false;
      if (!query) return true;
      return [order.id, order.customer, order.city, order.status].some((value) =>
        value.toLowerCase().includes(query)
      );
    });

    return [...list].sort((a, b) => {
      let difference = 0;
      if (sort.key === 'amount') {
        difference = a.amount - b.amount;
      } else if (sort.key === 'date') {
        difference = a.date.localeCompare(b.date) || a.id.localeCompare(b.id);
      } else if (sort.key === 'id') {
        difference = a.id.localeCompare(b.id);
      } else {
        difference = a.customer.localeCompare(b.customer);
      }
      return sort.direction === 'ascending' ? difference : -difference;
    });
  }, [search, sort, statusTab, summary.orders]);

  const delayedCount = summary.orders.filter((order) => order.status === 'Delayed').length;
  const avgDailyOrders = Math.round(summary.orderCount / summary.days);
  const onTimeGap = summary.onTimeRate - 95;

  const toggleSidebar = () => setSidebarOpen((open) => !open);
  const closeSidebar = () => setSidebarOpen(false);
  const closeSidebarWithFocus = () => {
    setSidebarOpen(false);
    toggleRef.current?.focus();
  };

  const handleSort = (key: SortKey) => {
    setSort((current) => {
      if (current.key === key) {
        return { key, direction: current.direction === 'ascending' ? 'descending' : 'ascending' };
      }
      const defaultDirection: SortDirection =
        key === 'amount' || key === 'date' ? 'descending' : 'ascending';
      return { key, direction: defaultDirection };
    });
  };

  const sortIndicator = (key: SortKey) => {
    if (sort.key !== key) return '↕';
    return sort.direction === 'ascending' ? '↑' : '↓';
  };

  const handleChartKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const count = summary.points.length;
    if (count === 0) return;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    setActivePoint((current) => {
      const base = current === null ? count - 1 : current;
      if (event.key === 'Home') return 0;
      if (event.key === 'End') return count - 1;
      if (event.key === 'ArrowLeft') return Math.max(0, base - 1);
      return Math.min(count - 1, base + 1);
    });
  };

  const activeChartPoint =
    activePoint !== null && summary.points[activePoint] ? summary.points[activePoint] : null;
  const activeChartCoord = activePoint !== null ? chart.coords[activePoint] : null;

  return (
    <div
      className={`demo demo-pulse${
        sidebarOpen ? ' demo-pulse--sidebar-open' : ' demo-pulse--sidebar-closed'
      }`}
    >
      <div className="pulse-app">
        <aside
          id="pulse-sidebar"
          className={`pulse-sidebar${sidebarOpen ? ' pulse-sidebar--open' : ''}`}
          aria-label="Dashboard navigation"
        >
          <div className="pulse-brand">
            <span className="pulse-brand__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path
                  d="M2.5 12.5h4l2.2-6 4 12 2.6-7.5h6.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="pulse-brand__text">
              Pulse<span className="pulse-brand__tag">Ops</span>
            </span>
            <button
              type="button"
              className="pulse-sidebar__close"
              aria-label="Close navigation"
              onClick={closeSidebarWithFocus}
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <p className="pulse-sidebar__label">Workspace</p>
          <nav className="pulse-nav" aria-label="Dashboard sections">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`pulse-nav__link${activeNav === item.label ? ' pulse-nav__link--active' : ''}`}
                aria-current={activeNav === item.label ? 'location' : undefined}
                onClick={() => {
                  setActiveNav(item.label);
                  if (
                    typeof window !== 'undefined' &&
                    typeof window.matchMedia === 'function' &&
                    !window.matchMedia('(min-width: 1000px)').matches
                  ) {
                    setSidebarOpen(false);
                  }
                }}
              >
                <span className="pulse-nav__icon" aria-hidden="true">
                  <NavIcon name={item.icon} />
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="pulse-sidebar__note">
            <p className="pulse-sidebar__note-title">
              <span className="pulse-sidebar__dot" aria-hidden="true" />
              Demo workspace
            </p>
            <p>
              Sample logistics data for a fictional delivery team. Nothing here is live or
              connected to a backend.
            </p>
          </div>
        </aside>

        {sidebarOpen ? (
          <div className="pulse-backdrop" aria-hidden="true" onClick={closeSidebar} />
        ) : null}

        <div className="pulse-body">
          <header className="pulse-topbar">
            <div className="pulse-topbar__left">
              <button
                ref={toggleRef}
                type="button"
                className="pulse-sidebar-toggle"
                aria-label="Toggle sidebar"
                aria-expanded={sidebarOpen}
                aria-controls="pulse-sidebar"
                onClick={toggleSidebar}
              >
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3 5.5h14M3 10h14M3 14.5h9" fill="none" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </button>
              <div className="pulse-topbar__id">
                <h1 className="pulse-topbar__title">Pulse</h1>
                <span className="pulse-topbar__crumb" aria-hidden="true">
                  /
                </span>
                <span className="pulse-topbar__sub">Operations overview</span>
              </div>
            </div>

            <div className="pulse-topbar__right">
              <div className="pulse-range" role="group" aria-label="Date range">
                {RANGES.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className="pulse-range__chip"
                    aria-pressed={range === item.key}
                    onClick={() => {
                      setRange(item.key);
                      setActivePoint(null);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <span className="pulse-demo-pill">
                <span className="pulse-demo-pill__dot" aria-hidden="true" />
                Sample data
              </span>
              <span className="pulse-avatar" aria-hidden="true">
                MO
              </span>
            </div>
          </header>

          <main id="pulse-main" className="pulse-main">
            <section id="pulse-overview" className="pulse-overview" aria-labelledby="pulse-overview-title">
              <div className="pulse-overview__head">
                <div>
                  <h2 id="pulse-overview-title" className="pulse-page-title">
                    Operations overview
                  </h2>
                  <p className="pulse-page-sub">
                    Last {summary.days} days ending {formatLongDate('2026-12-22')} (UTC). All
                    figures are deterministic demo data.
                  </p>
                </div>
                <div className="pulse-range-summary" aria-hidden="true">
                  <span className="pulse-range-summary__key">Range</span>
                  <span className="pulse-range-summary__value">{range}</span>
                </div>
              </div>

              <div className="pulse-kpis">
                <article className="pulse-kpi pulse-kpi--cyan" data-testid="kpi-revenue">
                  <div className="pulse-kpi__top">
                    <span className="pulse-kpi__label">Revenue</span>
                    <span className="pulse-kpi__icon" aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <path d="M10 3v14M6.5 6.5h5a2.5 2.5 0 0 1 0 5h-3a2.5 2.5 0 0 0 0 5h5" fill="none" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                  </div>
                  <p className="pulse-kpi__value">{formatCurrency(summary.revenue, 0)}</p>
                  <div className="pulse-kpi__foot">
                    <span className="pulse-kpi__meta">Net revenue in range</span>
                    <Sparkline values={summary.points.map((point) => point.revenue)} />
                  </div>
                </article>

                <article className="pulse-kpi pulse-kpi--blue" data-testid="kpi-orders">
                  <div className="pulse-kpi__top">
                    <span className="pulse-kpi__label">Orders</span>
                    <span className="pulse-kpi__icon" aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <path d="M4 5.5h12l-1 10H5l-1-10ZM7.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5" fill="none" strokeWidth="1.6" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                  <p className="pulse-kpi__value">{formatNumber(summary.orderCount)}</p>
                  <div className="pulse-kpi__foot">
                    <span className="pulse-kpi__meta">{formatNumber(avgDailyOrders)} per day average</span>
                    <Sparkline values={summary.points.map((point) => point.orders)} />
                  </div>
                </article>

                <article className="pulse-kpi pulse-kpi--amber" data-testid="kpi-aov">
                  <div className="pulse-kpi__top">
                    <span className="pulse-kpi__label">Avg. order value</span>
                    <span className="pulse-kpi__icon" aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <path d="M3 15.5 8 9l3 2.5 6-7" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M13 4.5h4V8.5" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                  <p className="pulse-kpi__value">{formatCurrency(summary.avgOrderValue, 2)}</p>
                  <div className="pulse-kpi__foot">
                    <span className="pulse-kpi__meta">Revenue divided by orders</span>
                    <Sparkline
                      values={summary.points.map((point) => point.revenue / Math.max(point.orders, 1))}
                    />
                  </div>
                </article>

                <article className="pulse-kpi pulse-kpi--green" data-testid="kpi-ontime">
                  <div className="pulse-kpi__top">
                    <span className="pulse-kpi__label">On-time rate</span>
                    <span className="pulse-kpi__icon" aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <circle cx="10" cy="10" r="7" fill="none" strokeWidth="1.6" />
                        <path d="m6.8 10.2 2.1 2.1 4.4-4.6" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                  <p className="pulse-kpi__value">{summary.onTimeRate.toFixed(1)}%</p>
                  <div className="pulse-kpi__foot">
                    <span className="pulse-kpi__meta">Orders weighted by day</span>
                    <Sparkline values={summary.points.map((point) => point.onTimeRate)} />
                  </div>
                </article>
              </div>
            </section>

            <section id="pulse-revenue" className="pulse-panel pulse-revenue" aria-labelledby="pulse-revenue-title">
              <div className="pulse-panel__head">
                <div>
                  <h3 id="pulse-revenue-title" className="pulse-panel__title">
                    Revenue trend
                  </h3>
                  <p className="pulse-panel__sub">Daily net revenue in USD, hover or use arrow keys to inspect.</p>
                </div>
                <div className="pulse-panel__meta-group">
                  <span className="pulse-legend">
                    <span className="pulse-legend__dot" aria-hidden="true" />
                    Revenue
                  </span>
                  <span className="pulse-panel__peak">
                    Peak {formatShortDate(summary.peakPoint.date)} · {formatCurrency(summary.peakPoint.revenue)}
                  </span>
                </div>
              </div>

              <div
                className="pulse-chart"
                role="group"
                tabIndex={0}
                aria-label={`Revenue trend over the last ${summary.days} days, from ${formatCurrency(
                  summary.points[0].revenue
                )} on ${formatLongDate(summary.points[0].date)} to ${formatCurrency(
                  summary.points[summary.points.length - 1].revenue
                )} on ${formatLongDate(summary.points[summary.points.length - 1].date)}. Use arrow keys to inspect daily values.`}
                onKeyDown={handleChartKeyDown}
                onFocus={() => setActivePoint((current) => current ?? summary.points.length - 1)}
                onBlur={() => setActivePoint(null)}
                onMouseLeave={() => setActivePoint(null)}
              >
                <div className="pulse-chart__y" aria-hidden="true">
                  {chart.ticks
                    .slice()
                    .reverse()
                    .map((tick) => (
                      <span key={tick}>{compactAxis(tick)}</span>
                    ))}
                </div>

                <div className="pulse-chart__plot">
                  <svg
                    className="pulse-chart__svg"
                    viewBox="0 0 720 220"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="pulseRevenueFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    {chart.ticks.map((tick, index) => {
                      const y = 220 - (index / (chart.ticks.length - 1)) * 220;
                      return (
                        <line
                          key={tick}
                          x1="0"
                          x2="720"
                          y1={y}
                          y2={y}
                          stroke="#1E2A40"
                          strokeWidth="1"
                          vectorEffect="non-scaling-stroke"
                        />
                      );
                    })}
                    <path d={chart.areaPath} fill="url(#pulseRevenueFill)" />
                    <path
                      d={chart.linePath}
                      fill="none"
                      stroke="#22D3EE"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                    {activeChartCoord ? (
                      <line
                        x1={activeChartCoord.svgX}
                        x2={activeChartCoord.svgX}
                        y1="0"
                        y2="220"
                        stroke="#22D3EE"
                        strokeOpacity="0.45"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        vectorEffect="non-scaling-stroke"
                      />
                    ) : null}
                  </svg>

                  {chart.coords.map((coord, index) => (
                    <span
                      key={summary.points[index].date}
                      className={`pulse-chart__dot${
                        summary.points.length > 45 ? ' pulse-chart__dot--dense' : ''
                      }${activePoint === index ? ' pulse-chart__dot--active' : ''}`}
                      style={{ left: `${coord.xPct}%`, top: `${coord.yPct}%` }}
                      aria-hidden="true"
                    />
                  ))}

                  <div className="pulse-chart__hits">
                    {summary.points.map((point, index) => (
                      <div
                        key={point.date}
                        className="pulse-chart__hit"
                        data-testid="revenue-point"
                        aria-hidden="true"
                        onMouseEnter={() => setActivePoint(index)}
                      />
                    ))}
                  </div>

                  {activeChartPoint && activeChartCoord ? (
                    <div
                      className="pulse-chart__tooltip"
                      role="tooltip"
                      style={{
                        left: `clamp(78px, ${activeChartCoord.xPct}%, calc(100% - 78px))`,
                        top: '10px',
                      }}
                    >
                      <span className="pulse-chart__tooltip-date">
                        {formatLongDate(activeChartPoint.date)}
                      </span>
                      <span className="pulse-chart__tooltip-value">
                        {formatCurrency(activeChartPoint.revenue)}
                      </span>
                    </div>
                  ) : null}
                </div>

                <div className="pulse-chart__x" aria-hidden="true">
                  {chart.labelIndices.map((index) => (
                    <span key={index}>{formatShortDate(summary.points[index].date)}</span>
                  ))}
                </div>
              </div>
            </section>

            <div className="pulse-lower">
              <section id="pulse-mix" className="pulse-panel" aria-labelledby="pulse-mix-title">
                <div className="pulse-panel__head">
                  <div>
                    <h3 id="pulse-mix-title" className="pulse-panel__title">
                      Order mix
                    </h3>
                    <p className="pulse-panel__sub">Estimated shipments by service level in range.</p>
                  </div>
                  <span className="pulse-panel__peak">{formatNumber(summary.orderCount)} orders</span>
                </div>

                <ul className="pulse-cats">
                  {summary.categories.map((category) => (
                    <li key={category.name} className="pulse-cat">
                      <div className="pulse-cat__row">
                        <span className="pulse-cat__name">{category.name}</span>
                        <span className="pulse-cat__value">
                          {formatNumber(category.volume)}
                          <span className="pulse-cat__share"> · {Math.round(category.share * 100)}%</span>
                        </span>
                      </div>
                      <div className="pulse-cat__track" aria-hidden="true">
                        <span
                          className="pulse-cat__fill"
                          style={{ width: `${category.percentOfMax}%`, background: category.color }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="pulse-signals" className="pulse-panel" aria-labelledby="pulse-signals-title">
                <div className="pulse-panel__head">
                  <div>
                    <h3 id="pulse-signals-title" className="pulse-panel__title">
                      Signals
                    </h3>
                    <p className="pulse-panel__sub">Quick reads derived from the selected range.</p>
                  </div>
                  <span className="pulse-badge pulse-badge--cyan">Auto</span>
                </div>

                <ul className="pulse-signals">
                  <li className="pulse-signal">
                    <span className="pulse-signal__icon pulse-signal__icon--cyan" aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <path d="M3 14.5 8 8.5l3 2.5 6-7" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <div>
                      <p className="pulse-signal__label">Peak revenue day</p>
                      <p className="pulse-signal__value">
                        {formatShortDate(summary.peakPoint.date)} · {formatCurrency(summary.peakPoint.revenue)}
                      </p>
                      <p className="pulse-signal__detail">
                        Highest single day in the last {summary.days} days.
                      </p>
                    </div>
                  </li>
                  <li className="pulse-signal">
                    <span className="pulse-signal__icon pulse-signal__icon--amber" aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <path d="M10 4 17 16H3L10 4Z" fill="none" strokeWidth="1.6" strokeLinejoin="round" />
                        <path d="M10 8.5v3.5M10 14.2v.3" fill="none" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                    <div>
                      <p className="pulse-signal__label">Delayed orders</p>
                      <p className="pulse-signal__value">
                        {delayedCount} {delayedCount === 1 ? 'order' : 'orders'} flagged
                      </p>
                      <p className="pulse-signal__detail">
                        Counted from the sample order table for this range.
                      </p>
                    </div>
                  </li>
                  <li className="pulse-signal">
                    <span className="pulse-signal__icon pulse-signal__icon--blue" aria-hidden="true">
                      <svg viewBox="0 0 20 20">
                        <circle cx="10" cy="10" r="7" fill="none" strokeWidth="1.6" />
                        <path d="M10 6.5V10l2.4 1.5" fill="none" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                    <div>
                      <p className="pulse-signal__label">On-time vs 95% target</p>
                      <p className="pulse-signal__value">
                        {onTimeGap >= 0 ? '+' : ''}
                        {onTimeGap.toFixed(1)} pts
                      </p>
                      <p className="pulse-signal__detail">
                        Weighted average across the selected range.
                      </p>
                    </div>
                  </li>
                </ul>
              </section>
            </div>

            <section id="pulse-orders" className="pulse-panel pulse-orders" aria-labelledby="pulse-orders-title">
              <div className="pulse-panel__head pulse-panel__head--wrap">
                <div>
                  <h3 id="pulse-orders-title" className="pulse-panel__title">
                    Recent orders
                  </h3>
                  <p className="pulse-panel__sub">
                    Filter by status, search customers and cities, or click a column heading to sort.
                  </p>
                </div>
                <label className="pulse-search">
                  <span className="pulse-search__icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <circle cx="9" cy="9" r="5.2" fill="none" strokeWidth="1.6" />
                      <path d="m13 13 4 4" fill="none" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                  <span className="pulse-sr">Search orders</span>
                  <input
                    type="search"
                    className="pulse-search__input"
                    placeholder="Search orders, customers, cities"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </label>
              </div>

              <div className="pulse-orders__controls">
                <div className="pulse-tabs" role="group" aria-label="Order status">
                  {STATUS_TABS.map((tab) => {
                    const count =
                      tab === 'All'
                        ? summary.orders.length
                        : summary.orders.filter((order) => order.status === tab).length;
                    return (
                      <button
                        key={tab}
                        type="button"
                        className="pulse-tab"
                        aria-pressed={statusTab === tab}
                        onClick={() => setStatusTab(tab)}
                      >
                        {tab}
                        <span className="pulse-tab__count" aria-hidden="true">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="pulse-orders__count" role="status">
                  Showing {filteredOrders.length} of {summary.orders.length} orders
                </p>
              </div>

              <div className="pulse-table-wrap">
                <table className="pulse-table">
                  <caption className="pulse-sr">Orders in the selected date range</caption>
                  <thead>
                    <tr>
                      <th scope="col" aria-sort={sort.key === 'id' ? sort.direction : 'none'}>
                        <button type="button" className="pulse-sort" onClick={() => handleSort('id')}>
                          Order
                          <span className="pulse-sort__mark" aria-hidden="true">
                            {sortIndicator('id')}
                          </span>
                        </button>
                      </th>
                      <th scope="col" aria-sort={sort.key === 'customer' ? sort.direction : 'none'}>
                        <button type="button" className="pulse-sort" onClick={() => handleSort('customer')}>
                          Customer
                          <span className="pulse-sort__mark" aria-hidden="true">
                            {sortIndicator('customer')}
                          </span>
                        </button>
                      </th>
                      <th scope="col">City</th>
                      <th scope="col">Status</th>
                      <th scope="col" className="pulse-table__num" aria-sort={sort.key === 'amount' ? sort.direction : 'none'}>
                        <button type="button" className="pulse-sort" onClick={() => handleSort('amount')}>
                          Amount
                          <span className="pulse-sort__mark" aria-hidden="true">
                            {sortIndicator('amount')}
                          </span>
                        </button>
                      </th>
                      <th scope="col" aria-sort={sort.key === 'date' ? sort.direction : 'none'}>
                        <button type="button" className="pulse-sort" onClick={() => handleSort('date')}>
                          Date
                          <span className="pulse-sort__mark" aria-hidden="true">
                            {sortIndicator('date')}
                          </span>
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="pulse-table__empty">
                          No orders match these filters.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((order) => (
                        <tr key={order.id} data-testid="order-row">
                          <td data-testid="order-id" className="pulse-table__id">
                            {order.id}
                          </td>
                          <td className="pulse-table__customer">{order.customer}</td>
                          <td className="pulse-table__city">{order.city}</td>
                          <td>
                            <span
                              className={`pulse-status pulse-status--${order.status.toLowerCase().replace(' ', '-')}`}
                              data-testid="order-status"
                            >
                              <span className="pulse-status__dot" aria-hidden="true" />
                              {order.status}
                            </span>
                          </td>
                          <td data-testid="order-amount" className="pulse-table__num pulse-table__amount">
                            {formatCurrency(order.amount, 2)}
                          </td>
                          <td className="pulse-table__date">{formatShortDate(order.date)}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              <p className="pulse-orders__foot">
                {summary.orders.length} sample orders dated between {formatShortDate(
                  summary.points[0].date
                )} and {formatShortDate(summary.points[summary.points.length - 1].date)}.
              </p>
            </section>

            <footer className="pulse-footer">
              <p>Pulse is a fictional operations dashboard built as a showcase demo.</p>
              <p>Local deterministic dataset · No network requests</p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
