export interface Service {
  title: string;
  /** One short line. */
  description: string;
}

export const services: readonly Service[] = [
  {
    title: 'Landing pages',
    description: 'One focused page that explains an offer and leads to a clear action.',
  },
  {
    title: 'Animated marketing websites',
    description: 'Scroll-driven motion that respects reduced-motion settings.',
  },
  {
    title: 'Portfolio sites',
    description: 'A clean showcase that puts your best work first.',
  },
  {
    title: 'Responsive redesigns',
    description: 'An existing site reworked for phones, tablets and desktops.',
  },
  {
    title: 'Dashboards',
    description: 'Clear data views with summary cards and charts.',
  },
];
