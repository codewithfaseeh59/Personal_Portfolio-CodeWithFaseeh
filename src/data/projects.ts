import { routes } from '@/data/site';
import type { Project } from '@/types/project';

/** Shown as large cards in Featured work, in this order. */
export const featuredProjects: readonly Project[] = [
  {
    slug: 'scrollstudio',
    title: 'ScrollStudio',
    description:
      'A visual editor that exports native CSS scroll-driven animations and Motion (React) code.',
    tags: ['React', 'TypeScript', 'Vite', 'Vitest', 'Playwright'],
    image: {
      src: '/images/projects/scrollstudio.webp',
      alt: 'The ScrollStudio editor with a layer list, a stage showing a parallax scene and a keyframe timeline',
      width: 1906,
      height: 1022,
    },
    liveUrl: 'https://scrollstudio-editor.vercel.app/',
    repoUrl: 'https://github.com/codewithfaseeh59/scroll-animation-studio',
    caseStudyPath: routes.scrollStudio,
  },
  {
    slug: 'cinematic-next-starter',
    title: 'Cinematic Next Starter',
    description: 'A free starter template for scroll-driven landing pages.',
    tags: ['Next.js', 'TypeScript', 'GSAP', 'Lenis'],
    image: {
      src: '/images/projects/nocturne.webp',
      alt: 'The template’s demo page for a fictional studio, with a large headline over an orange glow and concentric circles',
      width: 1600,
      height: 902,
    },
    liveUrl: 'https://nocturne-cinematic.vercel.app/',
    repoUrl: 'https://github.com/codewithfaseeh59/cinematic-next-starter',
    badge: 'Template demo',
  },
  {
    slug: 'pulse-analytics',
    title: 'Pulse Analytics',
    description: 'A SaaS analytics dashboard with charts drawn by hand in SVG.',
    tags: ['React', 'TypeScript', 'SVG', 'Vite'],
    image: {
      src: '/images/projects/pulse-analytics.webp',
      alt: 'The Pulse Analytics dashboard in dark mode with summary cards, a revenue area chart, a bar chart and a donut chart',
      width: 1600,
      height: 902,
    },
    liveUrl: 'https://pulse-analytic-dashboard.vercel.app/',
    repoUrl: 'https://github.com/codewithfaseeh59/pulse-analytic-dashboard',
  },
  {
    slug: 'kinetik',
    title: 'KINETIK',
    description: 'A responsive gym website for a fictional fitness club chain.',
    tags: ['Next.js', 'TypeScript', 'GSAP', 'Lenis'],
    image: {
      src: '/images/projects/kinetik.webp',
      alt: 'The KINETIK home page with large “Train every day” lettering over a photo of a person stretching in a gym',
      width: 1600,
      height: 902,
    },
    liveUrl: 'https://kinetik-gym-website.vercel.app/',
    repoUrl: 'https://github.com/codewithfaseeh59/kinetik-gym-website',
    badge: 'Concept project',
  },
];
