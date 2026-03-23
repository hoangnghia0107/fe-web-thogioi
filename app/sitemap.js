import { publicApi } from '@/lib/api';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export default async function sitemap() {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/dich-vu`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/du-an`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/doi-ngu`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/ve-chung-toi`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/lien-he`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.7 },
  ];

  const dynamicPages = [];

  try {
    const [services, projectsRes, blogRes] = await Promise.all([
      publicApi.getServices(),
      publicApi.getProjects({ limit: 100 }),
      publicApi.getBlogPosts({ limit: 100 }),
    ]);

    services.forEach(s => dynamicPages.push({
      url: `${BASE_URL}/dich-vu/${s.slug}`,
      lastModified: new Date(s.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.8,
    }));

    (projectsRes?.data || []).forEach(p => dynamicPages.push({
      url: `${BASE_URL}/du-an/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

    (blogRes?.data || []).forEach(b => dynamicPages.push({
      url: `${BASE_URL}/blog/${b.slug}`,
      lastModified: new Date(b.updatedAt),
      changeFrequency: 'weekly',
      priority: 0.6,
    }));
  } catch {
    // Return static only if API fails
  }

  return [...staticPages, ...dynamicPages];
}
