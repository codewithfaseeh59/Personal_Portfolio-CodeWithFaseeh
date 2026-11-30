import { describe, expect, it } from 'vitest';
import { contact } from '@/data/contact';
import { faqs, packages, priceNote, processSteps, revisionsNote } from '@/data/offer';
import { currencies } from '@/lib/currency';
import { quoteLink } from '@/lib/quote';
import { faqSchema } from '@/lib/structuredData';

const content = { packages, priceNote, revisionsNote, processSteps, faqs };

/** Every string in the data, with the path to it for readable failures. */
function strings(value: unknown, path: string): [string, string][] {
  if (typeof value === 'string') return [[path, value]];

  return Object.entries(value as object).flatMap(([key, child]) =>
    strings(child, `${path}.${key}`),
  );
}

describe('offer content', () => {
  const entries = strings(content, 'offer');

  it('has no empty fields', () => {
    expect(entries.filter(([, text]) => text.trim() === '')).toEqual([]);
  });

  it('has no placeholder text left', () => {
    expect(entries.filter(([, text]) => /\[EDIT|TODO|___/i.test(text))).toEqual([]);
  });
});

describe('packages', () => {
  it('lists the three packages in order', () => {
    expect(packages.map((item) => item.name)).toEqual([
      'Landing Page',
      'Multi-page Website',
      'Redesign',
    ]);
  });

  it('shows the agreed starting prices and timelines', () => {
    expect(packages.map(({ timeline, price }) => ({ timeline, ...price }))).toEqual([
      { timeline: '5 to 7 days', USD: 150, PKR: 42_000 },
      { timeline: '10 to 14 days', USD: 300, PKR: 84_000 },
      { timeline: '7 to 14 days', USD: 200, PKR: 56_000 },
    ]);
  });

  describe.each(packages)('$name', (item) => {
    it('says who it is for, what it includes and how long', () => {
      expect(item.audience).not.toBe('');
      expect(item.includes.length).toBeGreaterThan(0);
      expect(item.timeline).not.toBe('');
    });

    it.each(currencies)('has a price in %s', (currency) => {
      expect(Number.isInteger(item.price[currency])).toBe(true);
      expect(item.price[currency]).toBeGreaterThan(0);
    });

    it('has a quote link with its name in the subject', () => {
      const link = new URL(quoteLink(item.name));

      expect(link.protocol).toBe('mailto:');
      expect(link.pathname).toBe(contact.email);
      expect(link.searchParams.get('subject')).toBe(`Quote request: ${item.name}`);
      expect([...link.searchParams.keys()]).toEqual(['subject']);
    });
  });
});

describe('process and questions', () => {
  it('has four steps', () => {
    expect(processSteps).toHaveLength(4);
  });

  it('has four or five questions', () => {
    expect(faqs.length).toBeGreaterThanOrEqual(4);
    expect(faqs.length).toBeLessThanOrEqual(5);
  });

  it('describes exactly the visible questions to search engines', () => {
    expect(
      faqSchema.mainEntity.map((entry) => ({
        question: entry.name,
        answer: entry.acceptedAnswer.text,
      })),
    ).toEqual(faqs);
  });
});
