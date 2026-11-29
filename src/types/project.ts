export type ProjectBadge = 'Template demo' | 'Concept project';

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
}
