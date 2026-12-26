import { Suspense } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { demoComponents, getDemo } from '../demo-registry';
import DemoShell from './DemoShell';
import NotFound from '../pages/NotFound';

export default function DemoRoute() {
  const { slug = '' } = useParams();
  const [searchParams] = useSearchParams();
  const demo = getDemo(slug);

  if (!demo) {
    return <NotFound />;
  }

  const DemoComponent = demoComponents[demo.slug];
  const preview = searchParams.get('preview') === '1';

  const content = (
    <Suspense
      fallback={
        <div className="demo-loading" role="status">
          Loading demo
        </div>
      }
    >
      <DemoComponent />
    </Suspense>
  );

  if (preview) {
    return content;
  }

  return <DemoShell demo={demo}>{content}</DemoShell>;
}
