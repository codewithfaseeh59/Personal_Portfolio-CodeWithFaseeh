import { describe, expect, it } from 'vitest';
import { moreProjects } from '@/data/moreProjects';

describe('more projects', () => {
  it('badges concept projects and the clone', () => {
    const badges = Object.fromEntries(
      moreProjects.map((project) => [project.title, project.badge]),
    );

    expect(badges).toEqual({
      'Nexus Game Store': 'Concept project',
      'Digital Agency Landing': 'Concept project',
      Noir: 'Concept project',
      'JELLY Design Lab': 'Concept project',
      Lumora: 'Clone',
      Ephemeral: 'Concept project',
    });
  });

  it('leaves out civil-engineering tools', () => {
    for (const project of moreProjects) {
      expect(`${project.title} ${project.url}`).not.toMatch(/str(uc|cu)t ?calc/i);
    }
  });

  it('links to each project once', () => {
    const urls = moreProjects.map((project) => project.url);

    expect(new Set(urls).size).toBe(urls.length);
  });

  describe.each(moreProjects)('$title', (project) => {
    it('has different tags and an https link', () => {
      expect(project.tags.length).toBeGreaterThan(0);
      expect(new Set(project.tags).size).toBe(project.tags.length);
      expect(project.url).toMatch(/^https:\/\//);
    });
  });
});
