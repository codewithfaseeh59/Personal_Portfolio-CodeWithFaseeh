import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { routes, site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';
import { personSchema } from '@/lib/structuredData';

describe('site address', () => {
  it('is the production https address without a trailing slash', () => {
    expect(site.url).toBe('https://codewithfaseeh.vercel.app');
  });
});

describe('page metadata', () => {
  const metadata = pageMetadata({
    title: 'Title',
    description: 'Description',
    path: routes.scrollStudio,
  });

  it('sets the canonical address and social cards', () => {
    expect(metadata.alternates?.canonical).toBe('/work/scrollstudio');
    expect(metadata.openGraph).toMatchObject({
      url: '/work/scrollstudio',
      title: 'Title',
      description: 'Description',
    });
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image' });
  });
});

describe('robots and sitemap', () => {
  it('allows crawling and points to the sitemap', () => {
    expect(robots()).toEqual({
      rules: { userAgent: '*', allow: '/' },
      sitemap: 'https://codewithfaseeh.vercel.app/sitemap.xml',
    });
  });

  it('lists both pages with absolute addresses', () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      'https://codewithfaseeh.vercel.app/',
      'https://codewithfaseeh.vercel.app/work/scrollstudio',
    ]);
  });
});

describe('structured data', () => {
  it('states only the agreed facts about the person', () => {
    expect(personSchema).toEqual({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Amir Faseeh Ur Rahman Khan',
      url: 'https://codewithfaseeh.vercel.app',
      jobTitle: 'Frontend Developer',
      address: { '@type': 'PostalAddress', addressCountry: 'PK' },
      sameAs: [
        'https://github.com/codewithfaseeh59',
        'https://www.linkedin.com/in/amir-faseeh-ur-rahman-khan-9008ab371/',
      ],
    });
  });
});
