import type { PhotoKey } from '../../photos';

export type Plan = {
  id: string;
  name: string;
  monthly: number;
  annual: number;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 19,
    annual: 15,
    blurb: 'For a first product and a small team finding its signal.',
    features: [
      'Up to 1 million events per month',
      'Three live dashboards',
      'Funnel and retention views',
      'Seven day event history',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    monthly: 49,
    annual: 39,
    blurb: 'For product teams that review the numbers together every week.',
    features: [
      'Up to 20 million events per month',
      'Unlimited dashboards and cohorts',
      'Shared annotations and notes',
      'Slack and email digests',
      'Twelve month event history',
    ],
    featured: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    monthly: 99,
    annual: 79,
    blurb: 'For data teams with warehouse tables and strict review habits.',
    features: [
      'Up to 200 million events per month',
      'Warehouse sync and custom models',
      'Role based access and audit log',
      'Anomaly alerts with context',
      'Priority support with a named engineer',
    ],
  },
];

export type Feature = {
  title: string;
  copy: string;
  tags: string[];
  icon: 'funnel' | 'cohort' | 'dashboards' | 'alerts';
};

export const features: Feature[] = [
  {
    title: 'Funnels without spreadsheets',
    copy: 'Drop a sequence of events onto a canvas and see where people stall, step by step, with the drop-off counted for you.',
    tags: ['Step breakdown', 'Time windows', 'Segment compare'],
    icon: 'funnel',
  },
  {
    title: 'Cohort views that stay readable',
    copy: 'Track weekly retention by signup source or plan. Hover any cell to see the count behind the colour.',
    tags: ['Weekly cohorts', 'Retention grid', 'Cohort export'],
    icon: 'cohort',
  },
  {
    title: 'Dashboards people actually open',
    copy: 'Assemble a morning review board from saved questions. Share one link, not a screenshot in a thread.',
    tags: ['Saved questions', 'Share links', 'Scheduled digest'],
    icon: 'dashboards',
  },
  {
    title: 'Alerts that explain themselves',
    copy: 'When a metric moves outside its usual range, Atlas includes the segment that moved and a link to the query behind it.',
    tags: ['Threshold rules', 'Root segment hint', 'Query link'],
    icon: 'alerts',
  },
];

export const metrics = [
  { value: '12.4M', label: 'Events mapped in the sample workspace' },
  { value: '38%', label: 'Less time spent assembling weekly reviews' },
  { value: '6 min', label: 'Median time to a first answered question' },
  { value: '42', label: 'Pre-built questions in the demo library' },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  photo: PhotoKey;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'We replaced three tabs and a spreadsheet with one board. Monday review now takes fifteen minutes instead of an afternoon.',
    name: 'Nadia Okafor',
    role: 'Head of Product, Kestrel Labs (fictional)',
    initials: 'NO',
    photo: 'atlas/nadia',
  },
  {
    quote:
      'The funnel builder is the first analytics tool our designers open without asking for help. That alone changed how we plan releases.',
    name: 'Tomas Lindqvist',
    role: 'Design Lead, Copper Bay (fictional)',
    initials: 'TL',
    photo: 'atlas/tomas',
  },
  {
    quote:
      'Anomaly alerts arrive with the segment already named. We spend our time deciding what to do, not hunting for the cause.',
    name: 'Priya Raman',
    role: 'Data Lead, Fernline (fictional)',
    initials: 'PR',
    photo: 'atlas/priya',
  },
];

export const customerLogos = [
  { name: 'Fernline', initials: 'F' },
  { name: 'Copper Bay', initials: 'CB' },
  { name: 'Pine & Pixel', initials: 'PP' },
  { name: 'Kestrel Labs', initials: 'KL' },
  { name: 'Quillwork', initials: 'Q' },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: 'Can I try Atlas before paying?',
    a: 'Yes. The free workspace includes every dashboard view and up to 50,000 events a month. No card is required, and nothing is created on this demo site.',
  },
  {
    q: 'How does billing work when I switch to annual?',
    a: 'Annual billing is charged once for twelve months at the yearly price shown on the pricing cards. In this demo the toggle only updates the displayed prices.',
  },
  {
    q: 'Do I need a data engineer to set up events?',
    a: 'No. The setup checklist walks through a small tracking snippet and names the six events that matter for a first funnel. Warehouse sync is optional on Scale.',
  },
  {
    q: 'Can I invite people who do not write queries?',
    a: 'Yes. Every chart can be pinned to a shared board, and viewers can filter by segment and date range without touching the query behind it.',
  },
  {
    q: 'Is Atlas a real product?',
    a: 'No. Atlas is a fictional analytics product built as a showcase demo for this studio site. All names, logos, figures and quotes are invented.',
  },
];

export const productMock = {
  workspace: 'Fernline / mobile app',
  range: 'Last 28 days',
  nav: [
    { label: 'Overview', active: true },
    { label: 'Funnels' },
    { label: 'Retention' },
    { label: 'Alerts' },
  ],
  stats: [
    { label: 'Weekly active', value: '48,210', delta: '+8.2%' },
    { label: 'Activation', value: '31.6%', delta: '+2.4%' },
    { label: 'Paid conversion', value: '4.9%', delta: '+0.3%' },
  ],
  segments: [
    { label: 'Invited teams', value: 72 },
    { label: 'Organic search', value: 54 },
    { label: 'Partner launch', value: 61 },
    { label: 'Product tour', value: 38 },
  ],
};
