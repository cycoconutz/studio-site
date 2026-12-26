import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { getAdjacentDemos, type DemoMeta } from '../demo-registry';
import { basePath } from '../lib/base';

type DemoShellProps = {
  demo: DemoMeta;
  children: ReactNode;
};

export default function DemoShell({ demo, children }: DemoShellProps) {
  const { prev, next } = getAdjacentDemos(demo.slug);

  return (
    <div className="demo-shell">
      <div className="demo-shell__content">{children}</div>
      <nav className="demo-bar" aria-label="Showcase demo navigation">
        <div className="demo-bar__inner">
          <p className="demo-bar__current">
            <span className="demo-bar__label">Showcase demo</span>
            <span className="demo-bar__name">{demo.name}</span>
          </p>
          <div className="demo-bar__links">
            <a className="demo-bar__all" href={`${basePath()}#work`}>
              All demos
            </a>
            {prev ? (
              <Link className="demo-bar__step" to={`/work/${prev.slug}`}>
                Previous: {prev.name}
              </Link>
            ) : null}
            {next ? (
              <Link className="demo-bar__step" to={`/work/${next.slug}`}>
                Next: {next.name}
              </Link>
            ) : null}
          </div>
        </div>
      </nav>
    </div>
  );
}
