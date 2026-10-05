#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { getAllProjects } from '../lib/content-loader';
import { getAllBlogPosts } from '../lib/content-loader';

const BASE_URL = 'https://franckinani.github.io/self_driven';
const PUBLIC_DIR = path.join(process.cwd(), 'public');

async function generateSitemapAndManifest() {
  const outDir = path.join(process.cwd(), 'out');
  
  // Ensure out directory exists
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // Static routes that always exist
  const staticRoutes = [
    '',
    '/projects/',
    '/future-projects/',
    '/blog/',
    '/about/',
    '/contact/',
  ];

  // Dynamic routes from content
  const projects = await getAllProjects();
  const blogPosts = await getAllBlogPosts();

  const projectRoutes = projects
    .filter(p => p.published !== false)
    .map(p => `/projects/${p.slug || p.id}/`);

  const blogRoutes = blogPosts
    .filter(p => p.published !== false)
    .map(p => `/blog/${p.slug || p.id}/`);

  // Also include future projects (planned)
  const futureProjectRoutes = projects
    .filter(p => p.status === 'planned' && p.published !== false)
    .map(p => `/future-projects/${p.slug || p.id}/`);

  const allRoutes = [
    ...staticRoutes,
    ...projectRoutes,
    ...blogRoutes,
    ...futureProjectRoutes,
  ].sort();

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map(route => `  <url>
    <loc>${BASE_URL}${route}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route === '' ? '1.0' : route.endsWith('/') ? '0.8' : '0.6'}</priority>
  </url>`).join('\n')}
</urlset>`;

  const sitemapPath = path.join(outDir, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, sitemap);
  
  // Also create a projects manifest in public directory for client-side fetching
  const projectsManifest = projects.map(p => ({
    id: p.id,
    slug: p.slug,
    title: p.title,
    description: p.description,
    date: p.date,
    tags: p.tags,
    tech: p.tech,
    github: p.github,
    live: p.live,
    demo: p.demo,
    impact: p.impact,
    status: p.status,
    category: p.category,
    featured: p.featured,
    published: p.published,
    image: p.image,
    screenshots: p.screenshots,
    features: p.features,
    challenges: p.challenges,
    learnings: p.learnings,
    focus: p.focus,
    signature: p.signature,
    problem: p.problem,
    system: p.system,
    constraints: p.constraints,
    decisions: p.decisions,
    evaluation: p.evaluation,
    failureModes: p.failureModes,
    limitations: p.limitations,
  }));
  
  const manifestPath = path.join(PUBLIC_DIR, 'projects.json');
  fs.writeFileSync(manifestPath, JSON.stringify(projectsManifest, null, 2));
  
  console.log(`✅ Sitemap generated: ${sitemapPath}`);
  console.log(`   ${allRoutes.length} URLs included`);
  console.log(`   - ${staticRoutes.length} static routes`);
  console.log(`   - ${projectRoutes.length} project routes`);
  console.log(`   - ${blogRoutes.length} blog routes`);
  console.log(`   - ${futureProjectRoutes.length} future project routes`);
  console.log(`✅ Projects manifest generated: ${manifestPath}`);
  console.log(`   ${projectsManifest.length} projects included`);
}

generateSitemapAndManifest().catch(console.error);