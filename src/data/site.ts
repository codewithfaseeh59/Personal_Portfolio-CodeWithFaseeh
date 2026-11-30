export const site = {
  /** Production address, without a trailing slash. Change it here only. */
  url: 'https://codewithfaseeh.vercel.app',
  jobTitle: 'Frontend Developer',
  name: 'Amir Faseeh Ur Rahman Khan',
  shortName: 'Faseeh Khan',
  title: 'Amir Faseeh Ur Rahman Khan | Frontend Developer',
  description:
    'Frontend developer from Peshawar, Pakistan, building with React, Next.js and TypeScript. Open to remote work.',
  cvPath: '/Amir_Faseeh_Ur_Rahman_Khan_CV.pdf',
} as const;

/** Every page of the site, used for links, metadata and the sitemap. */
export const routes = {
  home: '/',
  scrollStudio: '/work/scrollstudio',
} as const;

/**
 * Each id matches a section on the home page, listed in page order. The order
 * also numbers the section labels.
 */
export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'experiments', label: 'Experiments' },
  { id: 'about', label: 'About' },
  { id: 'work-with-me', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof navLinks)[number]['id'];
