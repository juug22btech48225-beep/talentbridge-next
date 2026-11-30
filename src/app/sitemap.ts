import type { MetadataRoute } from 'next';
import { COMPANIES, NAV, POST, PRACTICES } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'http://localhost:3073';
  const paths = [
    '/', ...NAV.map((n) => n.href), '/privacy', '/terms', `/insights/${POST.slug}`,
    ...COMPANIES.map((c) => `/work/${c.slug}`), ...PRACTICES.map((p) => `/practices/${p.slug}`)
  ];
  return paths.map((p) => ({ url: `${base}${p}`, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7 }));
}
