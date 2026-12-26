const capabilities = [
  { label: 'Front-end', value: 'React, TypeScript, semantic HTML, modern CSS, SVG data graphics' },
  { label: 'Back-end', value: 'APIs, server-side JavaScript, data modelling and small services' },
  { label: 'Data', value: 'Relational databases, local-first prototypes and static fixture data' },
  { label: 'Quality', value: 'WCAG AA contrast, keyboard paths, reduced motion, responsive from 360px' },
  { label: 'Delivery', value: 'Static hosting, custom domains, build pipelines and sitemaps' },
];

const principles = [
  'Show working software early, then refine it in the browser.',
  'Prefer static and fast by default. Add a server only when the task needs one.',
  'Make accessibility part of the build, not a cleanup pass.',
  'Leave a README so the next person can rebrand, extend or hand off the code.',
];

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
      <path
        d="M3.25 8.4 6.5 11.5 12.75 4.75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutSpec() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="section__inner">
        <div className="about-sheet">
          <div className="about-sheet__intro">
            <p className="kicker">About</p>
            <h2 id="about-title">One developer from brief to launch.</h2>
            <p className="about-sheet__lede">
              I design and build websites, dashboards and small web apps end to end. One person owns
              the type, the layout, the code and the deploy, so decisions stay consistent and
              nothing gets lost between design and build.
            </p>
            <div className="about-principles">
              <h3>Working principles</h3>
              <ul>
                {principles.map((principle) => (
                  <li key={principle}>
                    <CheckIcon />
                    <span>{principle}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="about-sheet__spec">
            <p className="spec-block__kicker">Capability sheet</p>
            <dl className="about-spec-table">
              {capabilities.map((capability) => (
                <div key={capability.label} className="about-spec-row">
                  <dt>{capability.label}</dt>
                  <dd>{capability.value}</dd>
                </div>
              ))}
            </dl>
            <p className="about-sheet__note">
              Every claim on this page describes the code in this build. Demo content in the
              showcase is fictional and labeled where it applies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
