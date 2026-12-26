const steps = [
  {
    number: '1',
    title: 'Discover',
    copy: 'A short brief on goals, audience and constraints. We agree on scope, routes and what success looks like before design starts.',
  },
  {
    number: '2',
    title: 'Design',
    copy: 'Type, color and layout direction applied to real screens, reviewed in the browser at mobile and desktop widths.',
  },
  {
    number: '3',
    title: 'Build',
    copy: 'Clean React and TypeScript with hand-built CSS, accessible markup and local data where a backend is not needed.',
  },
  {
    number: '4',
    title: 'Launch and grow',
    copy: 'Static build on free hosting, then measured improvements to speed, SEO, accessibility and new features.',
  },
];

export default function ProcessTimeline() {
  return (
    <section id="process" className="section process" aria-labelledby="process-title">
      <div className="section__inner">
        <header className="section-head">
          <div className="section-head__lead">
            <p className="kicker">Process</p>
            <h2 id="process-title">From first brief to launch day.</h2>
          </div>
          <p className="section-head__aside">
            Four steps, one owner and working software visible from the first week. No handoff gaps
            between design and engineering.
          </p>
        </header>

        <ol className="process-list">
          {steps.map((step) => (
            <li key={step.title} className="process-step">
              <span className="process-step__marker" aria-hidden="true">
                {step.number}
              </span>
              <div className="process-step__body">
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
