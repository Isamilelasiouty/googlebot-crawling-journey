import { MetadataRoute } from 'next';
import rawArticles from '@/data/articles.json';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://googlebot-crawling-journey.vercel.app';

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date('2026-06-01'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date('2026-06-01'),
      changeFrequency: 'daily',
      priority: 0.9,
    },
  ];

  const articleRoutes: MetadataRoute.Sitemap = rawArticles.map((art) => ({
    url: `${baseUrl}/articles/${art.slug}`,
    lastModified: new Date(art.publishedAt),
    changeFrequency: art.type === 'pillar' ? 'weekly' : 'monthly',
    priority: art.type === 'pillar' ? 0.95 : 0.8,
  }));

  return [...staticRoutes, ...articleRoutes];
}
