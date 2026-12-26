import type { PhotoKey } from '../../photos';

export const REPLY_DELAY_MS = 600;

export type PersonaId = 'billing' | 'technical' | 'onboarding';

export type Persona = {
  id: PersonaId;
  label: string;
  blurb: string;
  welcome: string;
  suggestions: string[];
  photo: PhotoKey;
};

export const personas: Persona[] = [
  {
    id: 'billing',
    label: 'Billing',
    blurb: 'For finance and admin teams comparing plans, invoices and cancellation terms.',
    welcome:
      'Hi, I am Relay, the local demo assistant. Ask me about plans, invoices, refunds, or how billing works on Relay.',
    suggestions: ['How much does it cost?', 'Can I get a refund?', 'How do invoices work?'],
    photo: 'relay/billing',
  },
  {
    id: 'technical',
    label: 'Technical',
    blurb: 'For developers wiring the widget, connecting tools and routing conversations.',
    welcome:
      'Hi, I am Relay, the local demo assistant. Ask me about setup, integrations, the chat widget, or handing off to a human.',
    suggestions: [
      'How do I set up Relay?',
      'Which integrations are supported?',
      'Can I hand off to a human?',
    ],
    photo: 'relay/technical',
  },
  {
    id: 'onboarding',
    label: 'Onboarding',
    blurb: 'For new teams importing help content, inviting colleagues and launching calmly.',
    welcome:
      'Hi, I am Relay, the local demo assistant. I can walk you through your first week, importing help articles, and inviting your team.',
    suggestions: [
      'What does onboarding include?',
      'How do I import help articles?',
      'How do I invite my team?',
    ],
    photo: 'relay/onboarding',
  },
];

export type Intent = 'handoff' | 'onboarding' | 'billing' | 'pricing' | 'setup' | 'fallback';

const answers: Record<Intent, string> = {
  handoff:
    'Of course. In a live deployment Relay would hand this conversation to a support teammate with the full transcript attached. In this local demo there is no real queue, so consider this the handoff confirmation.',
  onboarding:
    'Onboarding includes a guided checklist, a sample help center import and an invite link for your team. Start by importing five common questions, then review the answers in the preview panel. Nothing leaves your browser in this demo.',
  billing:
    'I can help with billing questions. Refunds are available within 14 days of a charge, and you can cancel or change seats at any time from the billing settings. In this local demo no real invoice is created. Ask me about pricing if you want plan details.',
  pricing:
    'Relay pricing has three plans. Starter is free for up to 50 conversations each month. Team is $29 per seat each month and Scale is $79 per seat each month. Every paid plan includes a 14 day trial, and annual billing saves two months.',
  setup:
    'Setup takes three steps: paste the Relay snippet into your site, connect your help desk or docs, then invite your team. The widget integrates with a help desk, CRM, team chat, docs, status page and webhooks. In this demo the integrations are shown as labels only.',
  fallback:
    'I do not have a canned answer for that yet. This is a local demo with a small set of topics, so try asking about pricing, setup, integrations, billing, or handing off to a human.',
};

const patterns: Array<{ intent: Intent; pattern: RegExp }> = [
  {
    intent: 'handoff',
    pattern: /human|agent|person|representative|someone|hand ?off|escalat|teammate|operator/i,
  },
  {
    intent: 'onboarding',
    pattern: /onboard|import|invite|first week|checklist|help article|knowledge base|migrat|my team/i,
  },
  {
    intent: 'billing',
    pattern: /refund|billing|invoice|charge|cancel|payment|subscription|seat|receipt/i,
  },
  {
    intent: 'pricing',
    pattern: /pricing|price|cost|how much|plan|tier|trial|free|annual|discount|budget/i,
  },
  {
    intent: 'setup',
    pattern: /set ?up|setup|install|integrat|connect|widget|snippet|api|webhook|deploy|configure|launch|supported|connector/i,
  },
];

export function matchIntent(input: string): Intent {
  const text = input.trim();
  if (!text) {
    return 'fallback';
  }
  for (const entry of patterns) {
    if (entry.pattern.test(text)) {
      return entry.intent;
    }
  }
  return 'fallback';
}

export function answerFor(input: string): { intent: Intent; text: string } {
  const intent = matchIntent(input);
  return { intent, text: answers[intent] };
}

export type Capability = {
  id: 'grounded' | 'handoff' | 'snippet' | 'tone';
  title: string;
  body: string;
};

export const capabilities: Capability[] = [
  {
    id: 'grounded',
    title: 'Grounded answers',
    body: 'Relay matches a visitor question to the closest answer in your help content instead of inventing one on the spot.',
  },
  {
    id: 'handoff',
    title: 'Warm handoff',
    body: 'When intent is unclear or a visitor asks for a person, Relay passes the transcript to a teammate with the context attached.',
  },
  {
    id: 'snippet',
    title: 'One snippet, any stack',
    body: 'Drop a single script tag into your site and keep the help desk and docs you already run.',
  },
  {
    id: 'tone',
    title: 'Persona starter prompts',
    body: 'Set a greeting and suggested prompts per audience so billing and technical visitors begin in the right place.',
  },
];

export type RelayStep = {
  title: string;
  body: string;
};

export const steps: RelayStep[] = [
  {
    title: 'Capture',
    body: 'A visitor asks a question in plain language from the chat widget.',
  },
  {
    title: 'Match',
    body: 'Relay scores the question against your published answers and checks confidence.',
  },
  {
    title: 'Answer',
    body: 'The closest answer streams back with a link to the source close at hand.',
  },
  {
    title: 'Handoff',
    body: 'Unclear or sensitive requests move to a person with the full transcript.',
  },
];

export const integrations: string[] = [
  'Help desk',
  'CRM',
  'Team chat',
  'Docs',
  'Status page',
  'Webhooks',
  'Incident notes',
  'Billing desk',
];

export type Plan = {
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: string[];
  featured: boolean;
};

export const plans: Plan[] = [
  {
    name: 'Starter',
    price: '$0',
    cadence: 'forever',
    summary: 'For a small site testing its first assistant.',
    features: [
      '1 assistant',
      '50 conversations each month',
      'Suggested prompts',
      'Local demo answers',
    ],
    featured: false,
  },
  {
    name: 'Team',
    price: '$29',
    cadence: 'per seat, each month',
    summary: 'For support teams sharing an inbox and a playbook.',
    features: [
      'Unlimited assistants',
      '2,000 conversations each month',
      'Help desk handoff',
      'Persona starter prompts',
    ],
    featured: true,
  },
  {
    name: 'Scale',
    price: '$79',
    cadence: 'per seat, each month',
    summary: 'For multi product teams with strict routing rules.',
    features: [
      'Custom intent rules',
      'Unlimited conversations',
      'SSO and audit log',
      'Priority connector support',
    ],
    featured: false,
  },
];
