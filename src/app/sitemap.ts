import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { getCategories, getHomeProducts, getStores } from '@/lib/queries';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages = ['', '/search', '/about', '/contact', '/privacy', '/terms'].map((p) => ({
    url: absoluteUrl(p || '/'),
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1 : 0.7
  }));

  try {
    const [products, categories, stores] = await Promise.all([getHomeProducts(), getCategories(), getStores()]);
    return [
      ...staticPages,
      ...products.map((p) => ({ url: absoluteUrl(`/product/${p.slug}`), lastModified: new Date(p.updated_at || Date.now()), changeFrequency: 'daily' as const, priority: 0.8 })),
      ...categories.map((c) => ({ url: absoluteUrl(`/category/${c.slug}`), lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 })),
      ...stores.map((s) => ({ url: absoluteUrl(`/stores/${s.slug}`), lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 }))
    ];
  } catch {
    return staticPages;
  }
}
