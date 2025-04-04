// app/sitemap.ts
import { Metadata } from 'next';

export default async function sitemap(): Promise<Metadata[]> {
  const baseUrl = 'https://anamnesai.com';
  
  // List of your main pages (add more as needed)
  const pages = [
    { path: '/', priority: 1.0 },
    { path: '/pricing', priority: 0.9 },
    { path: '/about', priority: 0.8 },
    { path: '/contact', priority: 0.7 },
  ];

  // Supported languages
  const languages = ['en', 'es', 'ru', 'kk'];
  
  // Generate entries with hreflang annotations
  return pages.flatMap(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: priority,
    alternates: {
      languages: Object.fromEntries(
        languages.map(lang => [lang, `${baseUrl}${path}?lang=${lang}`])
  )},
  }));
}