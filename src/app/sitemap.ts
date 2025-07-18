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

// Run the following command in your terminal to check the status of your local Git repository.
// git status
