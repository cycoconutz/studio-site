import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import '@fontsource/source-serif-4/400.css';
import '@fontsource/source-serif-4/600.css';
import '@fontsource/source-serif-4/700.css';
import '@fontsource/public-sans/400.css';
import '@fontsource/public-sans/500.css';
import '@fontsource/public-sans/600.css';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import { Photo } from '../../lib/photo';
import './demo.css';
import {
  articleFaqs,
  articleJsonLd,
  articleSeo,
  articleSources,
  articleTitle,
  articleToc,
  comparisonRows,
  guides,
  topics,
  type Guide,
  type Topic,
} from './data';

const jsonLdText = JSON.stringify(articleJsonLd, null, 2);

function FieldnoteMark() {
  return (
    <svg className="fn-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect x="2" y="2" width="36" height="36" rx="4" fill="#1E2A23" />
      <path
        d="M11 29c0-10 6-16 18-18-1 12-7 18-18 18Z"
        fill="#DDE5DA"
      />
      <path d="M11 29c5-6 10-10 16-14" fill="none" stroke="#B4532A" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg className="fn-chevron" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="fn-search__icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function FieldnotePage() {
  useDocumentMeta(
    'Fieldnote · Showcase demo',
    'SEO-first guide site with metadata panel demo. Fictional home-energy publication.'
  );

  const [view, setView] = useState<'hub' | 'article'>('hub');
  const [topic, setTopic] = useState<'All' | Topic>('All');
  const [query, setQuery] = useState('');
  const [seoOpen, setSeoOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState(articleToc[0].id);
  const [progress, setProgress] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const articleHeadingRef = useRef<HTMLHeadingElement>(null);
  const hubHeadingRef = useRef<HTMLHeadingElement>(null);
  const readButtonRef = useRef<HTMLButtonElement>(null);
  const pendingFocusRef = useRef<'hub' | 'article' | null>(null);

  const filteredGuides = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return guides.filter((guide) => {
      const matchesTopic = topic === 'All' || guide.topic === topic;
      if (!matchesTopic) {
        return false;
      }
      if (!needle) {
        return true;
      }
      const haystack = `${guide.title} ${guide.dek} ${guide.takeaway} ${guide.topic} ${guide.keywords.join(' ')}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [query, topic]);

  const featuredGuide = filteredGuides.find((guide) => guide.featured);
  const remainingGuides = filteredGuides.filter((guide) => guide !== featuredGuide);
  const hasFilters = query.trim() !== '' || topic !== 'All';

  useEffect(() => {
    const pending = pendingFocusRef.current;
    if (!pending) {
      return;
    }
    pendingFocusRef.current = null;
    const root = rootRef.current;
    if (root && typeof root.scrollIntoView === 'function') {
      const reduceMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
    if (pending === 'article') {
      articleHeadingRef.current?.focus({ preventScroll: true });
    } else if (readButtonRef.current) {
      readButtonRef.current.focus({ preventScroll: true });
    } else {
      hubHeadingRef.current?.focus({ preventScroll: true });
    }
  }, [view]);

  useEffect(() => {
    if (view !== 'article') {
      setProgress(0);
      return;
    }
    const updateProgress = () => {
      const element = articleRef.current;
      if (!element) {
        return;
      }
      const scrollable = element.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const articleTop = element.getBoundingClientRect().top + window.scrollY;
      const raw = ((window.scrollY - articleTop) / scrollable) * 100;
      setProgress(Math.min(100, Math.max(0, raw)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [view]);

  useEffect(() => {
    if (view !== 'article') {
      return;
    }
    const element = articleRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const sections = Array.from(element.querySelectorAll<HTMLElement>('[data-article-section]'));
    if (sections.length === 0) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: [0.1, 0.4, 0.7] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [view]);

  function openGuide() {
    pendingFocusRef.current = 'article';
    setActiveSection(articleToc[0].id);
    setOpenFaq(null);
    setSeoOpen(false);
    setProgress(0);
    setView('article');
  }

  function backToHub() {
    pendingFocusRef.current = 'hub';
    setView('hub');
  }

  function clearFilters() {
    setQuery('');
    setTopic('All');
  }

  function handleTocClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    setActiveSection(id);
    const target = articleRef.current?.querySelector<HTMLElement>(`#${id}`);
    if (!target) {
      return;
    }
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function renderGuideCard(guide: Guide) {
    return (
      <article className="fn-card" aria-labelledby={`guide-${guide.slug}`}>
        <div className="fn-card__art">
          <Photo
            id={guide.photo}
            alt={guide.photoAlt}
            className="fn-photo"
            sizes="(min-width: 1024px) 30vw, (min-width: 701px) 46vw, 100vw"
            loading="lazy"
          />
        </div>
        <p className="fn-guide-meta">
          <span className="fn-tag">{guide.topic}</span>
          <span>{guide.readTime}</span>
        </p>
        <h3 id={`guide-${guide.slug}`}>{guide.title}</h3>
        <p className="fn-card__dek">{guide.dek}</p>
        <p className="fn-card__takeaway">
          <span>Takeaway</span>
          {guide.takeaway}
        </p>
      </article>
    );
  }

  return (
    <div className="demo demo-fieldnote" id="top" ref={rootRef}>
      <header className={`fn-header${view === 'article' ? ' fn-header--article' : ''}`}>
        <div className="fn-wrap fn-header__inner">
          {view === 'hub' ? (
            <>
              <a className="fn-brand" href="#top">
                <FieldnoteMark />
                <span>Fieldnote</span>
              </a>
              <p className="fn-header__issue">Issue 24 / Winter 2026</p>
              <nav className="fn-nav" aria-label="Fieldnote sections">
                <a href="#guides">Guides</a>
                <a href="#topics">Topics</a>
                <a href="#about">About</a>
              </nav>
            </>
          ) : (
            <>
              <button
                type="button"
                className="fn-brand fn-brand--button"
                onClick={backToHub}
                aria-label="Fieldnote home"
              >
                <FieldnoteMark />
                <span>Fieldnote</span>
              </button>
              <p className="fn-header__crumb">Guides / Solar</p>
              <button type="button" className="fn-back" onClick={backToHub}>
                <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                  <path d="M16 10H5M9 5l-5 5 5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back to all guides
              </button>
            </>
          )}
        </div>
        {view === 'article' ? (
          <div
            className="fn-progress"
            role="progressbar"
            aria-label="Reading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
        ) : null}
      </header>

      {view === 'hub' ? (
        <main>
          <section className="fn-intro" aria-labelledby="fn-hub-title">
            <div className="fn-wrap fn-intro__inner">
              <div>
                <p className="fn-dateline">Fieldnote / Home energy, read slowly</p>
                <h1 id="fn-hub-title" ref={hubHeadingRef} tabIndex={-1} className="fn-intro__title">
                  Home energy advice, read slowly.
                </h1>
                <p className="fn-intro__lede">
                  Clear, practical guides for making a home warmer and cheaper to run, written for
                  people who would rather understand the system than guess at it.
                </p>
              </div>
              <aside className="fn-intro__note" aria-label="About Fieldnote">
                <p>
                  Fieldnote is a fictional publication and every guide here is demo content, not
                  professional advice.
                </p>
                <p>New guides arrive with each winter issue.</p>
              </aside>
            </div>
          </section>

          <section className="fn-filters" id="topics" aria-labelledby="fn-filters-title">
            <div className="fn-wrap">
              <div className="fn-filters__head">
                <h2 id="fn-filters-title">Browse the field notes</h2>
                <p className="fn-count" role="status" aria-live="polite">
                  Showing {filteredGuides.length} of {guides.length} guides
                </p>
              </div>
              <div className="fn-filters__controls">
                <div className="fn-search">
                  <label htmlFor="fn-search-input">Search guides</label>
                  <div className="fn-search__field">
                    <SearchIcon />
                    <input
                      id="fn-search-input"
                      type="search"
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Try solar, inverter or glazing"
                    />
                  </div>
                </div>
                <div className="fn-topics" role="group" aria-label="Filter by topic">
                  {(['All', ...topics] as Array<'All' | Topic>).map((item) => (
                    <button
                      key={item}
                      type="button"
                      className="fn-topic"
                      aria-pressed={topic === item}
                      onClick={() => setTopic(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="fn-guides" id="guides" aria-label="Guide library">
            <div className="fn-wrap">
              {filteredGuides.length === 0 ? (
                <div className="fn-empty">
                  <h2>No guides match</h2>
                  <p>Try a broader topic or clear the search to see all six guides.</p>
                  {hasFilters ? (
                    <button type="button" className="fn-button" onClick={clearFilters}>
                      Clear filters
                    </button>
                  ) : null}
                </div>
              ) : (
                <>
                  {featuredGuide ? (
                    <article className="fn-feature" aria-labelledby={`guide-${featuredGuide.slug}`}>
                      <div className="fn-feature__art">
                        <Photo
                          id={featuredGuide.photo}
                          alt={featuredGuide.photoAlt}
                          className="fn-photo"
                          sizes="(min-width: 901px) 54vw, 100vw"
                          loading="eager"
                          fetchPriority="high"
                        />
                      </div>
                      <div className="fn-feature__body">
                        <p className="fn-guide-meta">
                          <span className="fn-tag">{featuredGuide.topic}</span>
                          <span>{featuredGuide.readTime}</span>
                          <span>Featured guide</span>
                        </p>
                        <h2 id={`guide-${featuredGuide.slug}`}>{featuredGuide.title}</h2>
                        <p className="fn-feature__dek">{featuredGuide.dek}</p>
                        <p className="fn-feature__takeaway">
                          <span>Key takeaway</span>
                          {featuredGuide.takeaway}
                        </p>
                        <button
                          type="button"
                          ref={readButtonRef}
                          className="fn-button fn-button--clay"
                          onClick={openGuide}
                        >
                          Read the featured guide
                          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                            <path d="M4 10h11M11 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </article>
                  ) : null}

                  {remainingGuides.length > 0 ? (
                    <>
                      <h2 className="fn-guides__subhead">
                        {featuredGuide
                          ? 'More field notes'
                          : hasFilters
                            ? 'Matching guides'
                            : 'All guides'}
                      </h2>
                      <ul className="fn-cards">
                        {remainingGuides.map((guide) => (
                          <li key={guide.slug}>{renderGuideCard(guide)}</li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </>
              )}
            </div>
          </section>

          <section className="fn-about" id="about" aria-labelledby="fn-about-title">
            <div className="fn-wrap">
              <h2 id="fn-about-title">How Fieldnote works</h2>
              <div className="fn-about__grid">
                <div>
                  <h3>Readable first</h3>
                  <p>Every guide opens with the short answer, then explains the reasoning without hiding behind jargon.</p>
                </div>
                <div>
                  <h3>Show the working</h3>
                  <p>Costs, tables and sources sit beside the advice so you can check the assumptions yourself.</p>
                </div>
                <div>
                  <h3>Demo, clearly labeled</h3>
                  <p>Fieldnote is a fictional publication built for this showcase. Guides are illustrative, not professional advice.</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <main className="fn-article-view">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLdText }}
          />
          <div className="fn-wrap">
            <nav className="fn-breadcrumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <button type="button" className="fn-breadcrumb__link" onClick={backToHub}>
                    Guides
                  </button>
                </li>
                <li aria-hidden="true">/</li>
                <li>Solar</li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Solar panels</li>
              </ol>
            </nav>

            <header className="fn-article__header">
              <div className="fn-article__intro">
                <p className="fn-guide-meta">
                  <span className="fn-tag">Solar</span>
                  <span>9 min read</span>
                  <span>Updated 18 December 2026</span>
                </p>
                <h1 id="fn-article-title" ref={articleHeadingRef} tabIndex={-1} className="fn-article__title">
                  {articleTitle}
                </h1>
                <p className="fn-article__dek">
                  What a rooftop array does, how the inverter turns daylight into mains power, and
                  where the money actually goes. A plain-language guide with the numbers shown.
                </p>
                <p className="fn-article__byline">By the Fieldnote demo desk / Fictional demo publication</p>
              </div>
              <div className="fn-article__art">
                <Photo
                  id="fieldnote/featured"
                  alt="Solar panels on the roof of a brick house in warm low sun under a blue sky"
                  className="fn-photo"
                  sizes="(min-width: 901px) 36vw, 100vw"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </header>

            <div className="fn-article__layout">
              <aside className="fn-article__aside">
                <nav className="fn-toc" aria-label="Table of contents">
                  <h2 className="fn-toc__title">In this guide</h2>
                  <ol>
                    {articleToc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={activeSection === item.id ? 'fn-toc__link fn-toc__link--active' : 'fn-toc__link'}
                          aria-current={activeSection === item.id ? 'location' : undefined}
                          onClick={(event) => handleTocClick(event, item.id)}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="fn-seo">
                  <button
                    type="button"
                    className="fn-seo__toggle"
                    aria-expanded={seoOpen}
                    aria-controls="fn-seo-panel"
                    onClick={() => setSeoOpen((open) => !open)}
                  >
                    <span>SEO under the hood</span>
                    <Chevron />
                  </button>
                  {seoOpen ? (
                    <div id="fn-seo-panel" className="fn-seo__panel">
                      <p className="fn-seo__note">
                        Demo panel: live metadata preview for this article.
                      </p>
                      <dl className="fn-seo__list">
                        <div>
                          <dt>Meta title</dt>
                          <dd aria-label="Meta title">{articleSeo.metaTitle}</dd>
                        </div>
                        <div>
                          <dt>Meta description</dt>
                          <dd aria-label="Meta description">{articleSeo.metaDescription}</dd>
                        </div>
                        <div>
                          <dt>Canonical URL</dt>
                          <dd aria-label="Canonical URL">
                            <code>{articleSeo.canonical}</code>
                          </dd>
                        </div>
                      </dl>

                      <h3 className="fn-seo__heading">Open Graph preview</h3>
                      <div className="fn-og" aria-label="Open Graph preview card">
                        <div className="fn-og__image">
                          <Photo
                            id="fieldnote/featured"
                            decorative
                            className="fn-photo"
                            sizes="17rem"
                            loading="lazy"
                          />
                        </div>
                        <div className="fn-og__body">
                          <span className="fn-og__domain">{articleSeo.ogDomain}</span>
                          <strong>{articleTitle}</strong>
                          <p>{articleSeo.metaDescription}</p>
                        </div>
                      </div>

                      <h3 className="fn-seo__heading">JSON-LD</h3>
                      <pre className="fn-seo__code" aria-label="JSON-LD snippet" tabIndex={0}>
                        <code>{jsonLdText}</code>
                      </pre>
                    </div>
                  ) : null}
                </div>
              </aside>

              <article className="fn-article" ref={articleRef} aria-labelledby="fn-article-title">
                <section id="why-solar" data-article-section aria-labelledby="h-why">
                  <h2 id="h-why">Why rooftop solar is having a moment</h2>
                  <p>
                    A solar panel is a quiet sheet of silicon that turns daylight into direct
                    current electricity. There is no boiler, no flame and almost nothing to wear
                    out. In a rooftop array, an inverter converts that current into the alternating
                    current your sockets and appliances already use.
                  </p>
                  <p>
                    That simplicity changes the maths of a home. Once the panels are on the roof,
                    every sunny hour offsets power you would otherwise buy. A well sited array can
                    cover a large share of daytime use and export the rest, which is why solar has
                    moved from a niche experiment to a routine roof upgrade.
                  </p>
                  <aside className="fn-callout fn-callout--sage" aria-label="The short version">
                    <p className="fn-callout__title">The short version</p>
                    <p>
                      Solar panels make electricity from daylight, not heat. A rooftop array feeds
                      your home first, then exports any surplus to the grid, so the best savings
                      come from using power while the sun is up.
                    </p>
                  </aside>
                </section>

                <section id="how-they-work" data-article-section aria-labelledby="h-how">
                  <h2 id="h-how">How a solar array actually powers a home</h2>
                  <p>
                    Follow the electricity through three stages. The panels on the roof produce
                    direct current whenever daylight reaches them. An inverter converts that into
                    alternating current for the house. Then a meter and switchboard direct power to
                    your appliances first and send any spare to the grid.
                  </p>
                  <div className="fn-flow" role="list" aria-label="Solar flow from roof panels to inverter to home and grid">
                    <div className="fn-flow__node" role="listitem">
                      <span className="fn-flow__step" aria-hidden="true">1</span>
                      <strong>Roof panels</strong>
                      <span>Turn daylight into direct current across the array.</span>
                    </div>
                    <div className="fn-flow__arrow" aria-hidden="true">
                      <svg viewBox="0 0 48 20" focusable="false">
                        <path d="M2 10h40M34 4l8 6-8 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="fn-flow__node" role="listitem">
                      <span className="fn-flow__step" aria-hidden="true">2</span>
                      <strong>Inverter</strong>
                      <span>Converts the current to mains electricity.</span>
                    </div>
                    <div className="fn-flow__arrow" aria-hidden="true">
                      <svg viewBox="0 0 48 20" focusable="false">
                        <path d="M2 10h40M34 4l8 6-8 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div className="fn-flow__node" role="listitem">
                      <span className="fn-flow__step" aria-hidden="true">3</span>
                      <strong>Home and grid</strong>
                      <span>Powers your rooms first, then exports the surplus.</span>
                    </div>
                  </div>
                  <h3>Daylight, not heat</h3>
                  <p>
                    Panels are tested at a standard set of conditions, but real roofs rarely match
                    them. Output rises with bright direct sun and falls on grey days, and heat
                    actually makes panels a little less efficient. That is why a cool, breezy
                    spring afternoon can produce just as well as a hot day in July.
                  </p>
                  <h3>Kilowatts and kilowatt hours, in plain terms</h3>
                  <p>
                    A system's size is quoted in kilowatts of capacity, while the electricity it
                    makes over time is measured in kilowatt hours. A four kilowatt array in a
                    decent location might generate around 3,600 kilowatt hours a year. Panels
                    facing east or west produce less at midday but stretch output into morning and
                    evening.
                  </p>
                  <aside className="fn-callout fn-callout--clay" aria-label="Watch the shade">
                    <p className="fn-callout__title">Watch the shade</p>
                    <p>
                      A chimney or tree can cut output from a whole string of panels. Ask the
                      installer to show a shade survey for the middle of the day in winter as well
                      as summer, and consider panel-level electronics where shade is hard to avoid.
                    </p>
                  </aside>
                </section>

                <section id="cost-and-savings" data-article-section aria-labelledby="h-cost">
                  <h2 id="h-cost">Cost and savings: the honest comparison</h2>
                  <p>
                    Upfront cost depends on the size of the array, the condition of the roof and
                    whether a battery or new switchboard is included. Running costs are low because
                    there is no fuel, but savings depend on how much of the daytime output your
                    home uses. The table below uses illustrative demo figures for a typical three
                    bedroom home.
                  </p>
                  <div className="fn-table-wrap" role="region" aria-label="Solar option comparison table" tabIndex={0}>
                    <table className="fn-table">
                      <caption>
                        Illustrative installed cost and annual saving for a typical three bedroom
                        home (fictional demo figures).
                      </caption>
                      <thead>
                        <tr>
                          <th scope="col">Solar option</th>
                          <th scope="col">Typical install cost</th>
                          <th scope="col">Running cost or saving a year</th>
                          <th scope="col">Best fit</th>
                        </tr>
                      </thead>
                      <tbody>
                        {comparisonRows.map((row) => (
                          <tr key={row.option}>
                            <th scope="row">{row.option}</th>
                            <td>{row.install}</td>
                            <td>{row.running}</td>
                            <td>{row.fit}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="fn-table__note">
                    Figures are illustrative demo values, not quotes. Always get a roof survey and
                    a written output estimate before committing to equipment.
                  </p>
                </section>

                <section id="sizing-and-roof" data-article-section aria-labelledby="h-sizing">
                  <h2 id="h-sizing">Sizing, roof checks and the order of work</h2>
                  <p>
                    An array should be sized around your roof and your habits, not around the
                    biggest panel deal on offer. An installer checks the pitch, the direction and
                    the age of the roof covering, then looks at how much electricity the household
                    uses during the day. Panels last decades, so a roof that needs replacing soon
                    should be fixed first.
                  </p>
                  <h3>Check the roof before the panels</h3>
                  <p>
                    Mounting rails are easiest to fit on sound tiles or slates, and a tired roof is
                    much cheaper to repair before an array is bolted above it. Ask how the mounts
                    are sealed, what happens to snow guards and access, and who removes panels if
                    roof work is needed later.
                  </p>
                  <h3>Get a shade survey and output estimate in writing</h3>
                  <p>
                    Ask for the estimated yearly generation, the assumptions behind it and the
                    inverter layout. If a quote skips the shade survey or cannot explain how the
                    panels will be wired, ask why before paying a deposit.
                  </p>
                  <aside className="fn-callout fn-callout--sage" aria-label="Before you book">
                    <p className="fn-callout__title">Before you book</p>
                    <p>
                      Clear the loft for the inverter and cabling, check the roof's age and decide
                      whether a battery is likely within a few years. Those three answers shape
                      the quote more than any brand comparison.
                    </p>
                  </aside>
                </section>

                <section id="common-myths" data-article-section aria-labelledby="h-myths">
                  <h2 id="h-myths">Three myths worth retiring</h2>
                  <h3>Solar only works in hot, sunny countries</h3>
                  <p>
                    Panels need daylight, not a heatwave. Cooler climates with long summer days
                    generate well, and modern panels keep working through cloud, rain and frost.
                    What matters most is an unshaded roof with a reasonable tilt.
                  </p>
                  <h3>Panels need cleaning every week</h3>
                  <p>
                    Rain usually does most of the work. In most places a yearly check is enough,
                    with a wash only where pollen, dust or bird droppings build up. Avoid climbing
                    on the roof yourself; ask the installer to check and clean the array safely.
                  </p>
                  <h3>A battery is essential from day one</h3>
                  <p>
                    A battery lets you store daytime power for the evening, which is useful if you
                    use most of your electricity after dark. It is not required to start. Many
                    homes run a well sized array first and add storage later once they can see how
                    much they export.
                  </p>
                </section>

                <section id="faq" data-article-section aria-labelledby="h-faq">
                  <h2 id="h-faq">Frequently asked questions</h2>
                  <div className="fn-faq">
                    {articleFaqs.map((faq, index) => {
                      const id = `fn-faq-${index}`;
                      const isOpen = openFaq === id;
                      return (
                        <div className="fn-faq__item" key={id}>
                          <h3>
                            <button
                              type="button"
                              id={`${id}-trigger`}
                              className="fn-faq__trigger"
                              aria-expanded={isOpen}
                              aria-controls={`${id}-answer`}
                              onClick={() => setOpenFaq(isOpen ? null : id)}
                            >
                              <span>{faq.q}</span>
                              <Chevron />
                            </button>
                          </h3>
                          {isOpen ? (
                            <div
                              id={`${id}-answer`}
                              className="fn-faq__answer"
                              role="region"
                              aria-labelledby={`${id}-trigger`}
                            >
                              <p>{faq.a}</p>
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section id="sources" data-article-section aria-labelledby="h-sources">
                  <h2 id="h-sources">Sources and further reading</h2>
                  <p>
                    This demo article points to fictional sources to show how an editorial page
                    would document its claims.
                  </p>
                  <ol className="fn-sources">
                    {articleSources.map((source) => (
                      <li key={source.label}>
                        <span className="fn-sources__label">{source.label}</span>
                        <span className="fn-sources__note">{source.note}</span>
                      </li>
                    ))}
                  </ol>
                </section>

                <footer className="fn-article__footer">
                  <p>
                    Fieldnote is a fictional publication. This guide is demo content and not
                    professional energy advice.
                  </p>
                  <button type="button" className="fn-button" onClick={backToHub}>
                    Browse all guides
                  </button>
                </footer>
              </article>
            </div>
          </div>
        </main>
      )}

      <footer className="fn-footer">
        <div className="fn-wrap fn-footer__inner">
          <p>
            <FieldnoteMark />
            Fieldnote is a fictional home-energy publication built as a showcase demo.
          </p>
          <p>Read slowly, check the figures, and get a survey before changing your heating or roof.</p>
        </div>
      </footer>
    </div>
  );
}
