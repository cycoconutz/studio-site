import type { PhotoKey } from '../../photos';

export type ProjectCategory = 'Identity' | 'Digital' | 'Editorial';

export type ProjectPhoto = {
  id: PhotoKey;
  alt: string;
};

export type ProjectArtKey =
  | 'botanics'
  | 'northline'
  | 'forma'
  | 'kestrel'
  | 'tideline'
  | 'ledger';

export type Project = {
  id: string;
  name: string;
  category: ProjectCategory;
  year: string;
  summary: string;
  services: string[];
  art: ProjectArtKey;
  photo: ProjectPhoto;
};

export type CaseStudy = {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  problem: string;
  role: string;
  outcome: string;
  metrics: string[];
  art: ProjectArtKey;
  photo: ProjectPhoto;
};

export const projectCategories: ProjectCategory[] = ['Identity', 'Digital', 'Editorial'];

export const projects: Project[] = [
  {
    id: 'halden-botanics',
    name: 'Halden Botanics',
    category: 'Identity',
    year: '2026',
    summary:
      'A seed library and workshop brand built around a modular leaf mark, a plain-spoken label system and a patient, generous grid.',
    services: ['Identity system', 'Packaging', 'Signage'],
    art: 'botanics',
    photo: {
      id: 'mono/project-6',
      alt: 'White potted cactus framed by black geometric chair struts against a pale wall',
    },
  },
  {
    id: 'northline-archive',
    name: 'Northline Archive',
    category: 'Editorial',
    year: '2025',
    summary:
      'A quarterly journal on northern architecture, set in a strict column grid with long captions and room for drawings to breathe.',
    services: ['Editorial design', 'Art direction', 'Type system'],
    art: 'northline',
    photo: {
      id: 'mono/project-1',
      alt: 'Low-angle view of city skyscrapers against a blue sky',
    },
  },
  {
    id: 'forma-sound',
    name: 'Forma Sound',
    category: 'Digital',
    year: '2026',
    summary:
      'A listening room and label catalogue for experimental music, built as a calm index that keeps the record at the centre.',
    services: ['Web design', 'Interface', 'Motion'],
    art: 'forma',
    photo: {
      id: 'mono/project-2',
      alt: 'Abstract black and white curved slats forming bold diagonal stripes',
    },
  },
  {
    id: 'kestrel-coffee',
    name: 'Kestrel Coffee',
    category: 'Identity',
    year: '2025',
    summary:
      'A roaster identity that borrows from wayfinding: bold marks, plain bags and a warm, direct voice across shop and wholesale.',
    services: ['Identity system', 'Packaging', 'Lettering'],
    art: 'kestrel',
    photo: {
      id: 'mono/project-5',
      alt: 'Dark moody close-up of a portafilter filled with ground coffee on a worn table',
    },
  },
  {
    id: 'tideline-museum',
    name: 'Tideline Museum',
    category: 'Digital',
    year: '2024',
    summary:
      'An exhibition site about the shifting coast, with a horizon that answers the scroll and a reading path that stays calm.',
    services: ['Web design', 'Creative direction', 'Front-end build'],
    art: 'tideline',
    photo: {
      id: 'mono/project-3',
      alt: 'Grid of eight framed monochrome prints on a pale gallery wall',
    },
  },
  {
    id: 'ledger-small-things',
    name: 'Ledger of Small Things',
    category: 'Editorial',
    year: '2024',
    summary:
      'An exhibition catalogue and reading companion that gives everyday objects the same space and care as monuments.',
    services: ['Book design', 'Typography', 'Print production'],
    art: 'ledger',
    photo: {
      id: 'mono/project-4',
      alt: 'Wireframe sketches and a smartphone on a wooden studio desk',
    },
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'halden',
    title: 'A seed library that reads like a field guide',
    category: 'Identity',
    year: '2026',
    problem:
      'Halden lends seeds and runs growing workshops, but its old identity looked like a garden centre flyer. Visitors could not tell a workshop from a seed sale, and the packets disappeared into kitchen drawers.',
    role: 'Art direction, identity system, packaging and a 48-page printed catalogue. I drew a modular leaf mark that recombines across packets, badges and window decals, then tested every size from a 30 mm label to a shopfront.',
    outcome:
      'The new system puts a category colour and a plain-language sowing line on every packet, so the shelf explains itself. Workshop dates sit on a single cobalt band that runs through print and web.',
    metrics: [
      'Demo metric: 2.4x more workshop sign-ups in a fictional pilot',
      'Demo metric: 38 percent more returning seed borrowers',
    ],
    art: 'botanics',
    photo: {
      id: 'mono/project-6',
      alt: 'White potted cactus framed by black geometric chair struts against a pale wall',
    },
  },
  {
    id: 'forma',
    title: 'A record catalogue that gets out of the music\'s way',
    category: 'Digital',
    year: '2026',
    problem:
      'An experimental label had thirty releases spread across three dead-end pages. Reviewers could not find credits, and listeners bounced between a shop and a broken player.',
    role: 'UX structure, interface design, motion direction and a hand-built front-end prototype. One index holds every record, with the artwork carrying the colour and the interface staying mostly black and white.',
    outcome:
      'Each release now opens as a single page: cover, credits, a short preview and liner notes set in Newsreader. The layout collapses to one column on a phone without losing the catalogue rhythm.',
    metrics: [
      'Demo metric: 2.1x longer sessions in a prototype test',
      'Demo metric: 9 of 10 listeners found a credit in under 10 seconds',
    ],
    art: 'forma',
    photo: {
      id: 'mono/project-2',
      alt: 'Abstract black and white curved slats forming bold diagonal stripes',
    },
  },
  {
    id: 'tideline',
    title: 'A coastal exhibition with a horizon that moves',
    category: 'Digital',
    year: '2024',
    problem:
      'The museum\'s winter show about coastal change had dense wall text and a ticketing page with no story. Online visitors spent under a minute on the exhibition page and rarely reached the visit panel.',
    role: 'Creative direction, editorial layout and front-end development. The page is built as one long shoreline: a horizon line answers scroll gently while captions stay still and readable, and the whole piece works without motion.',
    outcome:
      'The exhibition page opens on one object and one sentence, then unfolds into five rooms. The visit panel sits at the end of the story with opening times and booking in plain sight.',
    metrics: [
      'Demo metric: 71 percent reached the visit panel, up from 29 percent',
      'Demo metric: 45 percent more booking clicks in a fictional month',
    ],
    art: 'tideline',
    photo: {
      id: 'mono/project-3',
      alt: 'Grid of eight framed monochrome prints on a pale gallery wall',
    },
  },
];
