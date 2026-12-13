import type { MetadataRoute } from 'next';
import { UI } from '@/data';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: UI.meta.siteUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
