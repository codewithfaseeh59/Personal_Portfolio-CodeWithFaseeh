import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { navLinks, site } from '@/data/site';

describe('navigation data', () => {
  it('lists the sections in page order', () => {
    expect(navLinks.map((link) => link.id)).toEqual([
      'work',
      'experiments',
      'about',
      'work-with-me',
      'contact',
    ]);
  });
});

describe('CV download', () => {
  it('points to a file in public/', () => {
    expect(existsSync(`public${site.cvPath}`)).toBe(true);
  });
});
