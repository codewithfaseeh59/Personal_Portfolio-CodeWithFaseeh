import { describe, expect, it } from 'vitest';
import { services } from '@/data/services';

describe('services', () => {
  it('lists what can be built', () => {
    expect(services.map((service) => service.title)).toEqual([
      'Landing pages',
      'Animated marketing websites',
      'Portfolio sites',
      'Responsive redesigns',
      'Dashboards',
    ]);
  });

  it('gives each a line without prices', () => {
    for (const service of services) {
      expect(service.description).not.toBe('');
      expect(service.description).not.toMatch(/[$€£]|\bPKR\b/);
    }
  });
});
