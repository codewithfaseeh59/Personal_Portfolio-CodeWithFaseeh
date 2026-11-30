import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { featuredProjects } from '@/data/projects';

describe('featured projects', () => {
  it('lists the four projects in order', () => {
    expect(featuredProjects.map((project) => project.slug)).toEqual([
      'scrollstudio',
      'cinematic-next-starter',
      'pulse-analytics',
      'kinetik',
    ]);
  });

  it('gives every project its own slug', () => {
    const slugs = featuredProjects.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('badges the template demo and the concept project', () => {
    const badges = Object.fromEntries(
      featuredProjects.map((project) => [project.slug, project.badge]),
    );

    expect(badges).toEqual({
      scrollstudio: undefined,
      'cinematic-next-starter': 'Template demo',
      'pulse-analytics': undefined,
      kinetik: 'Concept project',
    });
  });

  describe.each(featuredProjects)('$title', (project) => {
    it('has three to five different tags', () => {
      expect(project.tags.length).toBeGreaterThanOrEqual(3);
      expect(project.tags.length).toBeLessThanOrEqual(5);
      expect(new Set(project.tags).size).toBe(project.tags.length);
    });

    it('has a screenshot in public/ with alt text', () => {
      expect(existsSync(`public${project.image.src}`)).toBe(true);
      expect(project.image.alt).not.toBe('');
    });

    it('links to an https live site and a GitHub repository', () => {
      expect(project.liveUrl).toMatch(/^https:\/\//);
      expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/codewithfaseeh59\//);
    });
  });
});
