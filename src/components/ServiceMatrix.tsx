type ServiceIconName = 'design' | 'build' | 'dashboard' | 'seo' | 'ai' | 'care';

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: 'false' as const,
  };

  switch (name) {
    case 'design':
      return (
        <svg {...common}>
          <rect x="4.5" y="4.5" width="23" height="23" rx="5" />
          <path d="M4.5 12.5h23M12.5 4.5v23" />
          <rect x="12.5" y="12.5" width="7.5" height="7.5" rx="1.5" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'build':
      return (
        <svg {...common}>
          <rect x="4" y="6" width="24" height="20" rx="4" />
          <path d="M4 12h24M8.5 9h.01M11.5 9h.01" />
          <path d="M10.5 18l3.5 3.5M14 18l-3.5 3.5M18.5 18.25h5M18.5 21.25h3.5" />
        </svg>
      );
    case 'dashboard':
      return (
        <svg {...common}>
          <path d="M5.5 26.5v-21M5.5 26.5h21" />
          <path d="M10.5 21.5v-5M15.5 21.5v-10M20.5 21.5v-7M25 21.5V9.5" />
        </svg>
      );
    case 'seo':
      return (
        <svg {...common}>
          <circle cx="14" cy="14" r="7.5" />
          <path d="M19.6 19.6 26.5 26.5M11 14h6M14 11v6" />
        </svg>
      );
    case 'ai':
      return (
        <svg {...common}>
          <rect x="8" y="8" width="16" height="16" rx="4" />
          <rect x="12.5" y="12.5" width="7" height="7" rx="1.75" fill="currentColor" stroke="none" />
          <path d="M16 3.5v4.5M16 24v4.5M3.5 16H8M24 16h4.5M7.2 7.2l2.1 2.1M22.7 22.7l2.1 2.1M24.8 7.2l-2.1 2.1M9.3 22.7l-2.1 2.1" />
        </svg>
      );
    case 'care':
      return (
        <svg {...common}>
          <path d="M16 26.5s-8.5-5.2-8.5-12.2A4.8 4.8 0 0 1 16 11a4.8 4.8 0 0 1 8.5 3.3c0 7-8.5 12.2-8.5 12.2Z" />
          <path d="M11.5 15.5h3l1.5-2.75 2 5.25 1.5-2.5h1.5" />
        </svg>
      );
  }
}

const services: {
  title: string;
  copy: string;
  tags: string[];
  icon: ServiceIconName;
}[] = [
  {
    title: 'Web design',
    copy: 'Interfaces that make the offer obvious in the first screen, built on a clear type, color and grid system.',
    tags: ['Design systems', 'Art direction', 'Prototyping'],
    icon: 'design',
  },
  {
    title: 'Website builds',
    copy: 'Fast, accessible static sites with clean routes, per-page metadata and hosting that stays free.',
    tags: ['React', 'TypeScript', 'Static builds', 'GitHub Pages'],
    icon: 'build',
  },
  {
    title: 'Dashboards and internal tools',
    copy: 'Dense, readable data views that turn operational noise into decisions your team can act on.',
    tags: ['Data viz', 'SVG charts', 'Tables', 'Local data'],
    icon: 'dashboard',
  },
  {
    title: 'SEO optimization',
    copy: 'Structure, metadata and heading hierarchy that search engines can read and people can follow.',
    tags: ['Metadata', 'Structured data', 'Sitemaps', 'Core Web Vitals'],
    icon: 'seo',
  },
  {
    title: 'AI integration',
    copy: 'Useful assistants and automations scoped to real tasks, with clear limits, fallbacks and handoffs.',
    tags: ['Chat interfaces', 'Prompt design', 'Local demos', 'Handoff flows'],
    icon: 'ai',
  },
  {
    title: 'Care and growth',
    copy: 'Ongoing improvements to performance, accessibility, hosting and automation after launch.',
    tags: ['Performance', 'Accessibility', 'Hosting', 'Automation'],
    icon: 'care',
  },
];

export default function ServiceMatrix() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="section__inner">
        <header className="section-head">
          <div className="section-head__lead">
            <p className="kicker">Services</p>
            <h2 id="services-title">One developer, six ways to ship.</h2>
          </div>
          <p className="section-head__aside">
            Pick the piece you need or run the whole path from first sketch to a live site. Every
            service is built to work without a server bill or a maintenance crew.
          </p>
        </header>

        <div className="bento">
          {services.map((service) => (
            <article key={service.title} className={`service-cell service-cell--${service.icon}`}>
              <div className="service-cell__icon">
                <ServiceIcon name={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <ul className="service-tags" aria-label={`${service.title} capabilities`}>
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
