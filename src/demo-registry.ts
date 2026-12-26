import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

export type DemoMeta = {
  slug: string;
  name: string;
  tagline: string;
  service: string;
};

export const demos: DemoMeta[] = [
  {
    slug: 'atlas',
    name: 'Atlas',
    tagline: 'Analytics SaaS landing page',
    service: 'Web design and build',
  },
  {
    slug: 'pulse',
    name: 'Pulse',
    tagline: 'Operations dashboard with live-feeling data',
    service: 'Dashboards and internal tools',
  },
  {
    slug: 'north-supply',
    name: 'North Supply',
    tagline: 'Outdoor gear storefront with a working cart',
    service: 'Websites and e-commerce',
  },
  {
    slug: 'saffron',
    name: 'Saffron',
    tagline: 'Wood-fired bistro site with bookings',
    service: 'Web design and build',
  },
  {
    slug: 'mono',
    name: 'Mono',
    tagline: 'Editorial portfolio for a design studio',
    service: 'Portfolio and brand sites',
  },
  {
    slug: 'relay',
    name: 'Relay',
    tagline: 'AI support assistant with a live chat demo',
    service: 'AI integration',
  },
  {
    slug: 'fieldnote',
    name: 'Fieldnote',
    tagline: 'SEO-first guide site with metadata panel',
    service: 'SEO optimization',
  },
  {
    slug: 'tempo',
    name: 'Tempo',
    tagline: 'Fitness studio timetable and booking',
    service: 'Web apps and booking',
  },
];

export function getDemo(slug: string): DemoMeta | undefined {
  return demos.find((demo) => demo.slug === slug);
}

export function getAdjacentDemos(slug: string): { prev: DemoMeta | null; next: DemoMeta | null } {
  const index = demos.findIndex((demo) => demo.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? demos[index - 1] : null,
    next: index < demos.length - 1 ? demos[index + 1] : null,
  };
}

export const demoComponents: Record<string, LazyExoticComponent<ComponentType>> = {
  atlas: lazy(() => import('./demos/atlas/AtlasPage')),
  pulse: lazy(() => import('./demos/pulse/PulsePage')),
  'north-supply': lazy(() => import('./demos/north-supply/NorthSupplyPage')),
  saffron: lazy(() => import('./demos/saffron/SaffronPage')),
  mono: lazy(() => import('./demos/mono/MonoPage')),
  relay: lazy(() => import('./demos/relay/RelayPage')),
  fieldnote: lazy(() => import('./demos/fieldnote/FieldnotePage')),
  tempo: lazy(() => import('./demos/tempo/TempoPage')),
};
