import { describe, expect, it } from 'vitest';
import { skillGroups } from '@/data/skills';

const allSkills = skillGroups.flatMap((group) => group.skills);

describe('skills', () => {
  it('has the three groups in order', () => {
    expect(skillGroups.map((group) => group.title)).toEqual([
      'Frontend',
      'Animation',
      'Tooling',
    ]);
  });

  it('lists each skill once', () => {
    expect(new Set(allSkills).size).toBe(allSkills.length);
  });

  it.each(['Tailwind', 'Zustand', 'Three.js', 'Figma', 'React Testing Library'])(
    'does not claim %s',
    (skill) => {
      expect(allSkills.join(' ').toLowerCase()).not.toContain(skill.toLowerCase());
    },
  );
});
