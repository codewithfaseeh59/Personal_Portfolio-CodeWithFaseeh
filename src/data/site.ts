export interface NavLink {
  id: string;
  label: string;
}

export const site = {
  name: 'Amir Faseeh Ur Rahman Khan',
  shortName: 'Faseeh Khan',
  title: 'Amir Faseeh Ur Rahman Khan | Frontend Developer',
  description:
    'Frontend developer from Peshawar, Pakistan, building with React, Next.js and TypeScript. Open to remote work.',
  cvPath: '/Amir_Faseeh_Ur_Rahman_Khan_CV.pdf',
} as const;

/** Each id matches a section on the home page. */
export const navLinks: readonly NavLink[] = [
  { id: 'work', label: 'Work' },
  { id: 'experiments', label: 'Experiments' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];
