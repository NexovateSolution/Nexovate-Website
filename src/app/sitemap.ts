import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.nexovatesolution.com';

  const pages = [
    '/',
    '/about',
    '/blog',
    '/contact',
    '/get-a-quote',
    '/website-design-and-hosting',
    '/app-development',
    '/seo-services-in-ethiopia',
    '/graphics-designing',
    '/social-media-management',
    '/photography-and-videography',
    '/facebook-advertising-in-ethiopia',
    '/instagram-advertising-in-ethiopia',
    '/google-advertising-in-ethiopia',
  ];

  const sitemapEntries = pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: page === '/' ? 1 : 0.8,
  }));

  return sitemapEntries;
}
