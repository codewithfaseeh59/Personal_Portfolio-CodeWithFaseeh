import type { Metadata } from 'next';
import { site } from '@/data/site';

interface PageDetails {
  title: string;
  description: string;
  /** Path of the page, from `routes`. */
  path: string;
}

/**
 * Title, canonical address and social cards for one page. Relative addresses
 * become absolute through `metadataBase` in the root layout. The share image
 * comes from the `opengraph-image` file next to the page.
 */
export function pageMetadata({ title, description, path }: PageDetails): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: 'en_US',
      url: path,
      title,
      description,
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}
