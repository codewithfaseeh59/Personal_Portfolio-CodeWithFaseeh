import type { MetadataRoute } from 'next';
import { routes, site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(routes).map((path) => ({
    url: new URL(path, site.url).href,
  }));
}
