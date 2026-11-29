import { featuredProjects } from '@/data/projects';

export interface CaseStudySection {
  /** Unique, URL-safe id. */
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  link?: { label: string; url: string };
}

const project = featuredProjects.find(({ slug }) => slug === 'scrollstudio')!;

/*
 * Facts come from the README of the project's repository. The release is listed
 * on the repository's Releases page.
 */
const sections: readonly CaseStudySection[] = [
  {
    id: 'problem',
    title: 'The problem',
    paragraphs: [
      'Scroll-driven animation is easy to describe and slow to tune by hand. Moving a keyframe and seeing the result right away is much faster than editing percentages in a stylesheet.',
    ],
  },
  {
    id: 'built',
    title: 'What I built',
    paragraphs: [
      'A developer tool, not a no-code site builder: you lay out a scene on a stage, put keyframes on a scroll-progress timeline, and get code you can read and paste into a project.',
    ],
    items: [
      'A stage where layers can be dragged with snapping, resized and rotated.',
      'Rectangle, text and image layers, with an inspector for their values.',
      'A timeline with draggable keyframes, a scrubbable playhead and eight easings.',
      'A preview in the editor, and a browser preview that runs the real exported CSS with real scrolling.',
      'Export to CSS, Motion (React), a single HTML file or project JSON.',
      'Templates, undo and redo, autosave and share links.',
    ],
  },
  {
    id: 'structure',
    title: 'Structure: engine separate from the UI',
    paragraphs: [
      'The editor is a React app, but the animation logic lives in a pure TypeScript engine that does not import React, so it can be tested on its own.',
    ],
    items: [
      'The engine covers validation, easing, interpolation, document operations, history, serialization and code generation.',
      'The editor uses no animation library: its preview is driven by the engine.',
      'Document operations never change a project in place, which keeps undo simple.',
      'Exported CSS shows the final layout for reduced motion and in browsers without support.',
    ],
  },
  {
    id: 'testing',
    title: 'Testing',
    items: [
      'Vitest unit and component tests cover the engine, the store and the components, including checks of accessible names, landmarks and tab order.',
      'Playwright end-to-end tests run in Chromium: adding keyframes and scrubbing, loading a template, undo and redo from the keyboard, and scrolling the exported HTML.',
      'GitHub Actions runs lint, type check, unit tests, the build and the end-to-end tests on pull requests and on pushes to main.',
    ],
  },
  {
    id: 'release',
    title: 'Release',
    paragraphs: ['ScrollStudio is released as version 1.0.0 on GitHub.'],
    link: {
      label: 'See the v1.0.0 release',
      url: `${project.repoUrl}/releases/tag/v1.0.0`,
    },
  },
  {
    id: 'limits',
    title: 'Known limits',
    items: [
      'In the CSS export, horizontal and vertical movement are combined into one translate property, so they share keyframe positions and easings.',
      'Only the power2 and sine easings are approximated, and only in the CSS export. The largest difference I measured is about 0.53%.',
      'The resize and rotate handles work with a pointer only. The inspector fields and arrow-key shortcuts are the keyboard alternative.',
      'The tests check the generated Motion component for syntax and imports, but do not run it in a browser.',
      'There are no split-text or pinned-section animations.',
      'The editor can be used with a keyboard, but it has not been audited with a screen reader.',
    ],
  },
];

export const caseStudy = {
  title: project.title,
  summary:
    'A visual editor for scroll animations. You build a scene with layers and keyframes, preview it live, and export native CSS scroll-driven animations or Motion (React) code.',
  image: project.image,
  liveUrl: project.liveUrl,
  repoUrl: project.repoUrl,
  sections,
};
