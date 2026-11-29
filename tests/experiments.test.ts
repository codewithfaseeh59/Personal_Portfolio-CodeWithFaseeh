import { describe, expect, it } from 'vitest';
import { experiments } from '@/data/experiments';

describe('experiments', () => {
  it('lists only the editor and the components page', () => {
    expect(experiments.map((experiment) => experiment.url)).toEqual([
      'https://scrollstudio-editor.vercel.app/',
      'https://nocturne-cinematic.vercel.app/components',
    ]);
  });

  it('describes each one', () => {
    for (const experiment of experiments) {
      expect(experiment.title).not.toBe('');
      expect(experiment.description).not.toBe('');
    }
  });
});
