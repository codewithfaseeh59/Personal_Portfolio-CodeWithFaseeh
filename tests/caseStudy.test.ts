import { describe, expect, it } from 'vitest';
import { caseStudy } from '@/data/caseStudy';
import { featuredProjects } from '@/data/projects';
import { routes } from '@/data/site';

describe('ScrollStudio case study', () => {
  it('has its sections in order', () => {
    expect(caseStudy.sections.map((section) => section.id)).toEqual([
      'problem',
      'built',
      'structure',
      'testing',
      'release',
      'limits',
    ]);
  });

  it('lists all six known limits', () => {
    const limits = caseStudy.sections.find((section) => section.id === 'limits');

    expect(limits?.items).toHaveLength(6);
  });

  it('gives every section some content', () => {
    for (const section of caseStudy.sections) {
      expect((section.paragraphs ?? section.items)?.length).toBeGreaterThan(0);
    }
  });

  it('links to the live editor and the repository', () => {
    expect(caseStudy.liveUrl).toBe('https://scrollstudio-editor.vercel.app/');
    expect(caseStudy.repoUrl).toBe(
      'https://github.com/codewithfaseeh59/scroll-animation-studio',
    );
  });

  it('is linked from the ScrollStudio card only', () => {
    expect(
      featuredProjects.flatMap((project) =>
        project.caseStudyPath ? [[project.slug, project.caseStudyPath]] : [],
      ),
    ).toEqual([['scrollstudio', routes.scrollStudio]]);
  });
});
