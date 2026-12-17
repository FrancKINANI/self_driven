#!/usr/bin/env node
// Generates out/sitemap.xml after `next build` (see package.json postbuild).
// Runs in CI and locally; SITE_URL carries the GitHub Pages basePath.
import fs from 'fs';
import path from 'path';
import { getAllProjects, getAllBlogPosts } from '../lib/content-loader';
import { absoluteUrl } from '../lib/site';

interface Route {
  path: string;
  lastmod?: string;
  priority: string;
  changefreq: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function isoDate(value?: string): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString().split('T')[0];
}

async function generateSitemap() {
  const outDir = path.join(process.cwd(), 'out');
  fs.mkdirSync(outDir, { recursive: true });

  const projects = await getAllProjects();
  const posts = await getAllBlogPosts();

  const routes: Route[] = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/projects/', priority: '0.9', changefreq: 'weekly' },
    { path: '/blog/', priority: '0.9', changefreq: 'weekly' },
    { path: '/research/', priority: '0.8', changefreq: 'monthly' },
    { path: '/about/', priority: '0.7', changefreq: 'monthly' },
    { path: '/contact/', priority: '0.6', changefreq: 'yearly' },
    ...projects.map((p) => ({
      path: `/projects/${p.slug || p.id}/`,
      lastmod: isoDate(p.date),
      priority: p.signature ? '0.8' : '0.6',
      changefreq: 'monthly',
    })),
    ...posts.map((p) => ({
      path: `/blog/${p.slug || p.id}/`,
      lastmod: isoDate(p.date),
      priority: '0.6',
      changefreq: 'monthly',
    })),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${escapeXml(absoluteUrl(route.path))}</loc>${route.lastmod ? `\n    <lastmod>${route.lastmod}</lastmod>` : ''}
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  const sitemapPath = path.join(outDir, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, sitemap);
  console.log(`✅ Sitemap: ${sitemapPath} (${routes.length} URLs)`);
}

generateSitemap().catch((error) => {
  console.error('Failed to generate sitemap:', error);
  process.exit(1);
});
