import type { Prices } from '@/lib/currency';

/** Content of the "Work with me" section. */

export interface Package {
  name: string;
  /** Who it is for. */
  audience: string;
  includes: readonly string[];
  timeline: string;
  /** Starting prices. Each is a fixed number; nothing is converted. */
  price: Prices;
}

export const packages: readonly Package[] = [
  {
    name: 'Landing Page',
    audience: 'A single-page website for a business, product or launch',
    includes: [
      'Responsive design',
      'Scroll animations',
      'Contact button',
      'Basic SEO',
      'Deployment',
    ],
    timeline: '5 to 7 days',
    price: { USD: 150, PKR: 42_000 },
  },
  {
    name: 'Multi-page Website',
    audience: 'A small business site with several pages',
    includes: [
      'Up to 5 pages',
      'Responsive design',
      'Animations',
      'Basic SEO',
      'Deployment',
    ],
    timeline: '10 to 14 days',
    price: { USD: 300, PKR: 84_000 },
  },
  {
    name: 'Redesign',
    audience: 'An existing website that looks outdated or loads slowly',
    includes: [
      'New design',
      'Responsive layout',
      'Performance and accessibility improvements',
      'Deployment',
    ],
    timeline: '7 to 14 days',
    price: { USD: 200, PKR: 56_000 },
  },
];

export const priceNote =
  'Starting prices. The final quote depends on the scope of the project. Prices in PKR are fixed and not a live exchange rate.';

export const revisionsNote = 'Revisions are limited to 2 rounds.';

export const processSteps: readonly string[] = [
  'We talk about your goals and content.',
  'I send a plan and timeline.',
  'I build it and share progress.',
  'Delivery, revisions and handover.',
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: readonly Faq[] = [
  {
    question: 'How long does a website take?',
    answer: 'It depends on the scope. See the typical timeline on each package.',
  },
  {
    question: 'What do you need from me?',
    answer: 'Your content, your logo and some references.',
  },
  {
    question: 'What tech do you use?',
    answer: 'React, Next.js and TypeScript, with GSAP for animation.',
  },
  {
    question: 'How do we start?',
    answer: 'Email me and tell me what you need.',
  },
  {
    question: 'Do you work remotely?',
    answer: 'Yes, I work remotely from Pakistan.',
  },
];
