import { useMemo, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/newsreader/400.css';
import '@fontsource/newsreader/500.css';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import { Photo } from '../../lib/photo';
import { StatementArt } from './art';
import {
  caseStudies,
  projectCategories,
  projects,
  type ProjectCategory,
} from './data';
import './demo.css';

type Filter = 'All' | ProjectCategory;

const capabilities = [
  {
    name: 'Art direction',
    detail: 'Campaign and editorial direction from first sketch to final artwork.',
  },
  {
    name: 'Identity systems',
    detail: 'Marks, type, colour and the rules that keep them useful after launch.',
  },
  {
    name: 'Editorial design',
    detail: 'Books, journals and reports built on a grid that holds its nerve.',
  },
  {
    name: 'Web design and front end',
    detail: 'Static sites, hand-built, quick to load and comfortable on a phone.',
  },
  {
    name: 'Type and lettering',
    detail: 'Custom wordmarks and display lettering for print and screen.',
  },
  {
    name: 'Motion and interaction',
    detail: 'Small, purposeful movement that steps aside for reduced motion.',
  },
];

function handleAnchor(id: string) {
  return (event: ReactMouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth';
    if (typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({ behavior, block: 'start' });
    }
    if (typeof window.history.replaceState === 'function') {
      try {
        window.history.replaceState(null, '', `#${id}`);
      } catch {
        // Ignore history updates in restricted environments such as tests.
      }
    }
  };
}

function countFor(category: Filter): number {
  if (category === 'All') return projects.length;
  return projects.filter((project) => project.category === category).length;
}

export default function MonoPage() {
  useDocumentMeta(
    'Mono · Showcase demo',
    'Editorial portfolio demo for a fictional design studio, with selected work, case studies and a project preview.'
  );

  const [filter, setFilter] = useState<Filter>('All');
  const [previewId, setPreviewId] = useState(projects[0].id);

  const filteredProjects = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  const activeProject =
    filteredProjects.find((project) => project.id === previewId) ?? filteredProjects[0];

  function chooseFilter(next: Filter) {
    setFilter(next);
    const nextList = next === 'All' ? projects : projects.filter((project) => project.category === next);
    if (nextList.length > 0) setPreviewId(nextList[0].id);
  }

  return (
    <div className="demo demo-mono" id="top">
      <header className="mono-header">
        <div className="mono-wrap mono-header-inner">
          <a className="mono-brand" href="#top" onClick={handleAnchor('top')}>
            <span className="mono-brand-mark" aria-hidden="true" />
            Mono
          </a>
          <nav className="mono-nav" aria-label="Primary">
            <a href="#work" onClick={handleAnchor('work')}>
              Work
            </a>
            <a href="#case-studies" onClick={handleAnchor('case-studies')}>
              Case studies
            </a>
            <a href="#about" onClick={handleAnchor('about')}>
              About
            </a>
            <a href="#contact" onClick={handleAnchor('contact')}>
              Contact
            </a>
          </nav>
          <a className="mono-header-cta" href="#contact" onClick={handleAnchor('contact')}>
            Start a project
          </a>
        </div>
      </header>

      <main>
        <section className="mono-hero" aria-labelledby="mono-hero-title">
          <div className="mono-wrap mono-hero-grid">
            <div className="mono-hero-copy">
              <p className="mono-kicker">(Independent design practice · Fictional demo studio)</p>
              <h1 id="mono-hero-title" className="mono-hero-title">
                Clarity, with a <span className="mono-accent">point of view.</span>
              </h1>
              <p className="mono-hero-lede">
                Mono is the fictional studio of designer and art director Mara Voss. We build
                identities, publications and websites that state their case in the first three
                seconds, then reward a longer look.
              </p>
              <div className="mono-hero-actions">
                <a className="mono-button" href="#work" onClick={handleAnchor('work')}>
                  Selected work
                </a>
                <a className="mono-text-link" href="#case-studies" onClick={handleAnchor('case-studies')}>
                  Read the case studies
                </a>
              </div>
              <dl className="mono-hero-facts">
                <div>
                  <dt>Practice</dt>
                  <dd>Identity, editorial, digital</dd>
                </div>
                <div>
                  <dt>Projects shown</dt>
                  <dd>2024 to 2026 (fictional)</dd>
                </div>
                <div>
                  <dt>Studio</dt>
                  <dd>Rotterdam and remote</dd>
                </div>
              </dl>
            </div>
            <div className="mono-hero-art">
              <StatementArt />
            </div>
          </div>
        </section>

        <section id="work" className="mono-work mono-section" aria-labelledby="mono-work-title">
          <div className="mono-wrap">
            <div className="mono-section-head">
              <div>
                <p className="mono-kicker">(Selected work)</p>
                <h2 id="mono-work-title" className="mono-section-title">
                  Six projects, picked for the argument.
                </h2>
              </div>
              <p className="mono-section-note">
                Hover or focus a project to update the preview. All work, clients and descriptions
                here are fictional demo content.
              </p>
            </div>

            <div className="mono-controls">
              <div className="mono-chips" role="group" aria-label="Filter projects by category">
                {(['All', ...projectCategories] as Filter[]).map((category) => (
                  <button
                    key={category}
                    type="button"
                    className="mono-chip"
                    aria-pressed={filter === category}
                    onClick={() => chooseFilter(category)}
                  >
                    {category}
                    <span className="mono-chip-count" aria-hidden="true">
                      {countFor(category)}
                    </span>
                  </button>
                ))}
              </div>
              <p className="mono-count" role="status">
                Showing {filteredProjects.length} of {projects.length} projects
              </p>
            </div>

            <div className="mono-work-grid">
              <ul className="mono-list" aria-label="Selected work">
                {filteredProjects.map((project) => {
                  const active = activeProject.id === project.id;
                  return (
                    <li key={project.id}>
                      <button
                        type="button"
                        className="mono-project"
                        aria-pressed={active}
                        onMouseEnter={() => setPreviewId(project.id)}
                        onFocus={() => setPreviewId(project.id)}
                        onClick={() => setPreviewId(project.id)}
                      >
                        <span className="mono-project-name">{project.name}</span>
                        <span className="mono-project-meta">
                          {project.category} · {project.year}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <aside className="mono-preview" aria-label="Project preview" aria-live="polite">
                <div className="mono-preview-art" key={activeProject.id}>
                  <Photo
                    id={activeProject.photo.id}
                    alt={`${activeProject.name}: ${activeProject.photo.alt}`}
                    className="mono-photo"
                    sizes="(min-width: 920px) 40vw, 100vw"
                    loading={activeProject.id === projects[0].id ? 'eager' : 'lazy'}
                    fetchPriority={activeProject.id === projects[0].id ? 'high' : undefined}
                  />
                </div>
                <div className="mono-preview-body">
                  <p className="mono-preview-meta">
                    {activeProject.category} · {activeProject.year}
                  </p>
                  <h3 className="mono-preview-title">{activeProject.name}</h3>
                  <p className="mono-preview-summary">{activeProject.summary}</p>
                  <ul className="mono-preview-services" aria-label="Services">
                    {activeProject.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                  <p className="mono-preview-note">Fictional project, shown as demo content.</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="case-studies" className="mono-cases mono-section" aria-labelledby="mono-cases-title">
          <div className="mono-wrap">
            <div className="mono-section-head mono-section-head--dark">
              <div>
                <p className="mono-kicker mono-kicker--dark">(Case studies)</p>
                <h2 id="mono-cases-title" className="mono-section-title mono-section-title--dark">
                  Three projects, start to finish.
                </h2>
              </div>
              <p className="mono-cases-note">
                Fictional clients, written for this demo. Every figure below is an illustrative
                demo metric, not a real result.
              </p>
            </div>

            {caseStudies.map((study) => (
              <article key={study.id} className="mono-case" aria-labelledby={`mono-case-${study.id}`}>
                <div className="mono-case-aside">
                  <div className="mono-case-art">
                    <Photo
                      id={study.photo.id}
                      alt={`${study.title}: ${study.photo.alt}`}
                      className="mono-photo"
                      sizes="(min-width: 920px) 24rem, 100vw"
                      loading="lazy"
                    />
                  </div>
                  <p className="mono-case-meta">
                    {study.category} · {study.year}
                  </p>
                  <h3 id={`mono-case-${study.id}`} className="mono-case-title">
                    {study.title}
                  </h3>
                  <p className="mono-case-badge">Demo case study</p>
                </div>
                <div className="mono-case-body">
                  <div className="mono-case-row">
                    <h4 className="mono-case-label">Problem</h4>
                    <p>{study.problem}</p>
                  </div>
                  <div className="mono-case-row">
                    <h4 className="mono-case-label">Role</h4>
                    <p>{study.role}</p>
                  </div>
                  <div className="mono-case-row">
                    <h4 className="mono-case-label">Outcome</h4>
                    <div>
                      <p className="mono-case-outcome">{study.outcome}</p>
                      <p className="mono-metrics-title">Illustrative demo metrics</p>
                      <ul className="mono-metrics" aria-label="Illustrative demo metrics">
                        {study.metrics.map((metric) => (
                          <li key={metric}>{metric}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="mono-about mono-section" aria-labelledby="mono-about-title">
          <div className="mono-wrap mono-about-grid">
            <div>
              <p className="mono-kicker">(About)</p>
              <h2 id="mono-about-title" className="mono-section-title">
                One designer, a wide desk.
              </h2>
              <p className="mono-about-lede">
                Mono is the practice of Mara Voss, an art director and designer who works between
                identity, publishing and the web. Projects stay small on purpose: one pair of hands
                from the first conversation to the last export, with specialists brought in when a
                job needs a second craft.
              </p>
              <p className="mono-about-text">
                The work favours strong type, plain language and a restrained palette. Every
                project starts with a short written argument: what should this thing say, to whom,
                and why should anyone keep it? The design answers that brief and nothing extra.
              </p>
              <p className="mono-signature">Mara Voss, designer and art director (fictional)</p>
              <p className="mono-demo-note">
                Mono is a fictional studio built for this showcase demo. Names, projects, case
                studies and metrics are invented, and no real clients are represented.
              </p>
            </div>
            <div>
              <figure className="mono-about-figure">
                <div className="mono-about-photo">
                  <Photo
                    id="mono/studio"
                    alt="Mono studio loft with floor-to-ceiling windows overlooking the city"
                    className="mono-photo"
                    sizes="(min-width: 920px) 20rem, 100vw"
                    loading="lazy"
                  />
                </div>
                <figcaption>Studio loft, Rotterdam (fictional demo)</figcaption>
              </figure>
              <h3 className="mono-side-title">Capabilities</h3>
              <ul className="mono-capabilities">
                {capabilities.map((capability) => (
                  <li key={capability.name}>
                    <span className="mono-capability-name">{capability.name}</span>
                    <span className="mono-capability-detail">{capability.detail}</span>
                  </li>
                ))}
              </ul>
              <p className="mono-avail">
                Currently booking two projects for Q2 2027. Availability is fictional demo copy.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="mono-contact mono-section" aria-labelledby="mono-contact-title">
          <div className="mono-wrap mono-contact-grid">
            <div>
              <p className="mono-kicker">(Contact)</p>
              <h2 id="mono-contact-title" className="mono-contact-title">
                Have a project worth arguing for?
              </h2>
              <p className="mono-contact-lede">
                Send a short note about the work, the deadline and the shape of the budget. This is
                a demo portfolio, so the address below is fictional and nothing is monitored.
              </p>
              <a className="mono-email" href="mailto:studio@mono.demo">
                studio@mono.demo
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="mono-contact-aside">
              <h3 className="mono-side-title">A useful first note</h3>
              <ol className="mono-contact-list">
                <li>What the thing is, and who has to read it.</li>
                <li>The deadline you are working toward.</li>
                <li>The budget range, or the range you are trying to stay inside.</li>
                <li>Two or three references you like, and one you do not.</li>
              </ol>
              <a className="mono-text-link" href="#top" onClick={handleAnchor('top')}>
                Back to top
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mono-footer">
        <div className="mono-wrap mono-footer-inner">
          <a className="mono-brand" href="#top" onClick={handleAnchor('top')}>
            <span className="mono-brand-mark" aria-hidden="true" />
            Mono
          </a>
          <nav className="mono-footer-nav" aria-label="Footer">
            <a href="#work" onClick={handleAnchor('work')}>
              Work
            </a>
            <a href="#case-studies" onClick={handleAnchor('case-studies')}>
              Case studies
            </a>
            <a href="#about" onClick={handleAnchor('about')}>
              About
            </a>
            <a href="#contact" onClick={handleAnchor('contact')}>
              Contact
            </a>
          </nav>
          <p className="mono-footer-small">
            Mono is a fictional design studio and this portfolio is demo content. No real clients,
            metrics or commissions. Set in Space Grotesk and Newsreader.
          </p>
        </div>
      </footer>
    </div>
  );
}
