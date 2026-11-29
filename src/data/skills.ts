export interface SkillGroup {
  title: string;
  skills: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js'],
  },
  {
    title: 'Animation',
    skills: ['GSAP', 'ScrollTrigger', 'Lenis', 'Motion'],
  },
  {
    title: 'Tooling',
    skills: ['Git', 'GitHub Actions', 'Vite', 'Vitest', 'Playwright', 'Vercel'],
  },
];
