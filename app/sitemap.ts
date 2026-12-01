import type { MetadataRoute } from 'next';

import { projects } from '@/data/projects';
import { sitemapEntries } from '@/data/seo.mjs';

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapEntries(projects);
}
