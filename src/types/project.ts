export type ProjectBadge = 'Template demo' | 'Concept project' | 'Clone';

export interface Project {
  /** Unique, URL-safe id. */
  slug: string;
  title: string;
  /** One sentence. */
  description: string;
  /** Three to five, each verified against the project's repository. */
  tags: readonly string[];
  image: {
    /** Path under public/. */
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  liveUrl: string;
  repoUrl: string;
  badge?: ProjectBadge;
  /** Path of the page about this project, from `routes`. */
  caseStudyPath?: string;
}

/** A compact entry in Experiments. */
export interface Experiment {
  title: string;
  /** One sentence. */
  description: string;
  url: string;
}

/** A compact entry in More projects. */
export interface MoreProject {
  title: string;
  /** Verified against the project's repository and live site. */
  tags: readonly string[];
  url: string;
  badge?: ProjectBadge;
}
