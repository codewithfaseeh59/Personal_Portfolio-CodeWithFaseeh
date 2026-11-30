import { describe, expect, it } from 'vitest';
import { sectionLabel } from '@/lib/sections';

describe('section labels', () => {
  it('numbers sections by their page order', () => {
    expect(sectionLabel('work')).toBe('01 / Work');
    expect(sectionLabel('experiments')).toBe('02 / Experiments');
    expect(sectionLabel('about')).toBe('03 / About');
    expect(sectionLabel('work-with-me')).toBe('04 / Services');
    expect(sectionLabel('contact')).toBe('05 / Contact');
  });
});
