import type { PhotoKey } from '../../photos';

export type Topic = 'Heating' | 'Insulation' | 'Solar' | 'Retrofit';

export const topics: Topic[] = ['Heating', 'Insulation', 'Solar', 'Retrofit'];

export type Guide = {
  slug: string;
  title: string;
  dek: string;
  topic: Topic;
  readTime: string;
  takeaway: string;
  photo: PhotoKey;
  photoAlt: string;
  keywords: string[];
  featured?: boolean;
};

export const guides: Guide[] = [
  {
    slug: 'solar-panels',
    title: 'Solar panels, explained without the jargon',
    dek: 'What a rooftop array does, how the inverter turns daylight into mains power, and where the money actually goes.',
    topic: 'Solar',
    readTime: '9 min read',
    takeaway: 'Measure the roof and the shade first, then size the array around how your home uses power.',
    photo: 'fieldnote/featured',
    photoAlt: 'Solar panels on the roof of a brick house in warm low sun under a blue sky',
    keywords: ['solar', 'panels', 'roof', 'inverter', 'pv', 'daylight', 'solar panels'],
    featured: true,
  },
  {
    slug: 'ground-mounted-solar',
    title: 'Solar beyond the roof: a hillside array, explained',
    dek: 'When a roof is not the right site, rows of ground-mounted panels can still make sense. Here is how garden and shared arrays work.',
    topic: 'Solar',
    readTime: '5 min read',
    takeaway: 'Measure shade across the whole day and check the cable run before committing to a ground array.',
    photo: 'fieldnote/article-solar',
    photoAlt: 'Rows of solar panels across a green hillside under a clear blue sky',
    keywords: ['solar', 'panels', 'ground', 'hillside', 'array', 'shade', 'pv'],
  },
  {
    slug: 'heating-controls',
    title: 'Heating controls: switches, thermostats and timers',
    dek: 'A plain guide to the controls on your wall, and how a small schedule change can cut winter bills.',
    topic: 'Heating',
    readTime: '5 min read',
    takeaway: 'Set a comfort temperature, then let the timer drop it back while the house is empty.',
    photo: 'fieldnote/article-heating',
    photoAlt: 'White wall light switch on a pale wall, a simple home heating control',
    keywords: ['heating', 'controls', 'thermostat', 'timer', 'switch', 'bills', 'winter', 'zoning'],
  },
  {
    slug: 'whole-home-retrofit',
    title: 'A whole-home retrofit, room by room',
    dek: 'What a careful renovation gets right: sealing draughts, insulating the loft and planning ventilation before the new kitchen goes in.',
    topic: 'Retrofit',
    readTime: '7 min read',
    takeaway: 'Plan the fabric work first so every later upgrade, from glazing to heating, has less to carry.',
    photo: 'fieldnote/article-insulation',
    photoAlt: 'Bright renovated hallway with a glass sliding door, pale walls and wood floors',
    keywords: ['retrofit', 'renovation', 'hallway', 'insulation', 'draught', 'seal', 'ventilation'],
  },
  {
    slug: 'glazing-and-insulation',
    title: 'Glazing and insulation: how much glass is too much?',
    dek: 'Large windows bring daylight and views, but they lose heat faster than a wall. Here is how to balance the two.',
    topic: 'Insulation',
    readTime: '6 min read',
    takeaway: 'Choose good frames and double or triple glazing, then use curtains and blinds to keep winter warmth in at night.',
    photo: 'fieldnote/article-windows',
    photoAlt: 'Bright neutral living room with large windows and dining chairs in calm daylight',
    keywords: ['windows', 'glazing', 'insulation', 'daylight', 'glass', 'curtains', 'heat loss'],
  },
  {
    slug: 'wood-burners-and-fireplaces',
    title: 'Wood burners and fireplaces: warm, but are they efficient?',
    dek: 'A lit fire is comforting, yet an open hearth sends most of its heat up the chimney. A clear look at wood heating at home.',
    topic: 'Heating',
    readTime: '6 min read',
    takeaway: 'A modern stove with dry, seasoned logs burns cleaner than an open fire, but it should not be the only source of heat.',
    photo: 'fieldnote/article-radiator',
    photoAlt: 'Cozy wood-panelled room with a lit fireplace and large windows',
    keywords: ['wood', 'fireplace', 'stove', 'heating', 'logs', 'chimney', 'efficiency'],
  },
];

export type Faq = {
  q: string;
  a: string;
};

export type Source = {
  label: string;
  note: string;
};

export type ComparisonRow = {
  option: string;
  install: string;
  running: string;
  fit: string;
};

export type TocItem = {
  id: string;
  label: string;
};

export const articleSeo = {
  metaTitle: 'Solar panels, explained without the jargon | Fieldnote',
  metaDescription:
    'A plain-language guide to how rooftop solar panels turn daylight into power, what a system costs to install and run, and the roof checks to do first.',
  canonical: 'https://fieldnote.example/guides/solar-panels',
  ogDomain: 'fieldnote.example',
};

export const articleToc: TocItem[] = [
  { id: 'why-solar', label: 'Why rooftop solar is having a moment' },
  { id: 'how-they-work', label: 'How a solar array actually powers a home' },
  { id: 'cost-and-savings', label: 'Cost and savings: the honest comparison' },
  { id: 'sizing-and-roof', label: 'Sizing, roof checks and the order of work' },
  { id: 'common-myths', label: 'Three myths worth retiring' },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'sources', label: 'Sources and further reading' },
];

export const articleFaqs: Faq[] = [
  {
    q: 'Do solar panels work on cloudy days?',
    a: 'Yes, at a lower output. Panels respond to daylight rather than direct sun alone, so a bright overcast day still produces power. The yearly total depends more on shade from trees and chimneys than on the odd grey afternoon.',
  },
  {
    q: 'How much roof space does an array need?',
    a: 'A typical four kilowatt array uses around twenty square metres of unshaded roof, usually split across two rows of panels. A surveyor will measure the usable area around vents, skylights and the ridge.',
  },
  {
    q: 'What happens when the sun goes down?',
    a: 'The panels stop producing and your home draws power from the grid as usual. Without a battery, any surplus generated during the day is exported and credited on your bill.',
  },
  {
    q: 'Can I add a battery later?',
    a: 'In most cases yes, provided the inverter and wiring leave room for it. If you think a battery is likely within a few years, ask the installer to plan the layout now so the later job stays simple.',
  },
];

export const articleSources: Source[] = [
  {
    label: 'Fieldnote demo dataset: illustrative rooftop solar costs, 2026 (fictional).',
    note: 'Used for every cost figure in this guide.',
  },
  {
    label: 'Building Fabric Notes (fictional), Briefing 21: roof condition and solar mounting.',
    note: 'Referenced for the roof-first sequence.',
  },
  {
    label: 'Home Energy Advice Lab (fictional), reader survey autumn 2026.',
    note: 'Illustrative output and saving ranges.',
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    option: 'Rooftop solar array (4 kW)',
    install: '$6,000 to $10,000',
    running: 'Saves about $950 a year',
    fit: 'Most unshaded roofs with a south, east or west pitch',
  },
  {
    option: 'Solar plus home battery',
    install: '$11,000 to $17,000',
    running: 'Saves about $1,450 a year',
    fit: 'Households that use most power in the evening',
  },
  {
    option: 'Ground-mounted array',
    install: '$9,000 to $15,000',
    running: 'Saves about $1,050 a year',
    fit: 'Larger gardens or shared schemes with open sky',
  },
  {
    option: 'Solar thermal panels',
    install: '$4,000 to $7,000',
    running: 'Saves about $320 a year',
    fit: 'Homes with steady hot water demand',
  },
];

export const articleTitle = 'Solar panels, explained without the jargon';

export const articleJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      headline: articleTitle,
      description: articleSeo.metaDescription,
      url: articleSeo.canonical,
      datePublished: '2026-11-18',
      dateModified: '2026-12-18',
      articleSection: 'Solar',
      author: {
        '@type': 'Organization',
        name: 'Fieldnote demo desk',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fieldnote (fictional demo)',
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Guides',
          item: 'https://fieldnote.example/guides',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Solar',
          item: 'https://fieldnote.example/topics/solar',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: articleTitle,
          item: articleSeo.canonical,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: articleFaqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ],
};
