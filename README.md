# SelfDriven.ai — Portfolio

<img src="https://readdy.ai/api/search-image?query=modern%20developer%20portfolio%20site&width=1200&height=300" alt="SelfDriven.ai banner">

A modern, dynamic portfolio for an anonymous tech creator focused on AI, robotics and blockchain. Built with Next.js (App Router), TypeScript and Tailwind CSS. Content is file-based: add Markdown blog posts and JSON project files to publish without editing application code.

---

## Quick Links
- Content folder: `content/` (`content/blog/`, `content/projects/`)
- Content templates: `content/blog/_template-blog-post.md`, `content/projects/_template-project.json`
- Content APIs: `lib/content-loader.ts` (simple), `lib/content-manager.ts` (validated + cached)
- Types & schemas: `lib/types.ts`
- Middleware & security: `middleware.ts`
- Next config: `next.config.mjs`
- Site config: `lib/config.ts`
- Production guide: `PRODUCTION.md`
- Content guide: `CONTENT_GUIDE.md`

---

## Quick Start

Prerequisites
- Node.js 18+
- npm (or yarn/pnpm)

Install and run locally:
```bash
git clone https://github.com/FrancKINANI/self_driven.git
cd self_driven
npm install
npm run dev
# Open http://localhost:3000
```

Build & start (production):
```bash
npm run build
npm start
```

Lint:
```bash
npm run lint
```

---

## Project Overview

Key ideas
- File-based CMS: posts in `content/blog/*.md`, projects in `content/projects/*.json`. Filename (without extension) becomes the slug (URL).
- Two content APIs:
  - Simple: `lib/content-loader.ts` — straightforward FS helpers.
  - Rich: `lib/content-manager.ts` — cached, validated, search & filter support.
- Security middleware: `middleware.ts` sets security headers, CSP, rate limiting, bot detection.
- Styling: Tailwind CSS configured in `tailwind.config.js`, global styles in `app/globals.css`.

Core technologies
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- gray-matter for Markdown front matter
- In-memory caching (ContentManager) — swap for Redis in production

---

## File Structure (short)
- app/ — Next.js app router pages/components
- content/
  - blog/ (*.md)
  - projects/ (*.json)
- lib/
  - content-loader.ts (simple helpers)
  - content-manager.ts (validated/cached API)
  - types.ts (interfaces)
  - config.ts (site settings)
- middleware.ts
- next.config.mjs
- content templates: `content/blog/_template-blog-post.md`, `content/projects/_template-project.json`

---

## Content Authoring

Two supported types:
1. Blog posts — Markdown files in `content/blog/`
2. Projects — JSON files in `content/projects/`

Filename rules:
- `content/blog/my-post.md` -> `/blog/my-post`
- `content/projects/cool-project.json` -> `/projects/cool-project`

Templates provided:
- `content/blog/_template-blog-post.md`
- `content/projects/_template-project.json`

### Blog post front matter (example)
Use the template or copy/paste the front matter pattern:

```yaml
---
title: "My Post Title"
date: "2024-01-01"
tags: ["AI","Robotics"]
category: "Technical"
featured: false
published: true
description: "Short SEO-friendly description"
image: "https://example.com/image.jpg"
readTime: "5 min read"   # optional; auto-calculated if omitted
excerpt: "Short summary" # optional
---
```

Minimum requirements:
- filename: slug (e.g., `my-first-post.md`)
- title, date recommended
- `published: false` will hide the post

Body supports standard Markdown (code blocks, images, lists, etc.). See `content/blog/_template-blog-post.md` for a full template and best practices.

### Project JSON structure (example)
Copy `content/projects/_template-project.json` and edit:

Required / recommended fields:
```json
{
  "title": "Project Title",
  "description": "Short description",
  "date": "2024-01-01",
  "tags": ["AI", "Demo"],
  "tech": ["Python","ROS2"],
  "github": "https://github.com/you/project",
  "live": "https://project-demo.com",
  "impact": "Key outcome or metric",
  "status": "completed",      // completed | in-progress | planned
  "category": "Robotics",
  "featured": false,
  "published": true,
  "image": "/images/projects/your-project/hero.jpg",
  "screenshots": ["/images/..."]
}
```

Notes:
- `id` and `slug` are optional; loader uses the filename if missing.
- Invalid JSON will be skipped — check logs/local console.

For more authoring tips and examples read: CONTENT_GUIDE.md.

---

## Programmatic API (copy-paste examples)

Two layers are available:

1) Simple loader (filesystem helpers)
- lib/content-loader.ts exports:
  - getAllBlogPosts(): Promise<BlogPost[]>
  - getBlogPost(slug: string): Promise<BlogPost | null>
  - getAllProjects(): Promise<Project[]>
  - getProject(slug: string): Promise<Project | null>

Example (server component / API route):
```ts
import { getAllBlogPosts } from 'lib/content-loader';

export default async function Page() {
  const posts = await getAllBlogPosts();
  return (
    <div>
      {posts.map(p => (
        <article key={p.slug}>
          <h2>{p.title}</h2>
          <p>{p.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
```

2) ContentManager (validated, cached, search & filters)
- lib/content-manager.ts exports `contentManager` singleton with:
  - getAllBlogPosts(options?: FilterOptions & SortOptions)
  - getBlogPost(slug)
  - getAllProjects(options?: FilterOptions & SortOptions)
  - getProject(slug)
  - searchContent(query)
  - getContentMetadata()
  - clearCache()

Example usage:
```ts
import { contentManager } from 'lib/content-manager';

export default async function ProjectsPage() {
  // Get published projects sorted by date desc
  const projects = await contentManager.getAllProjects({ published: true, field: 'date', order: 'desc' });
  return (
    <div>
      {projects.map(p => (
        <article key={p.slug}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </article>
      ))}
    </div>
  );
}
```

Search example:
```ts
const results = await contentManager.searchContent('robot');
results.forEach(r => console.log(r.type, r.item.title, r.score));
```

Caching note:
- ContentManager caches reads for 5 minutes (CACHE_TTL). In development, call `contentManager.clearCache()` after adding files if you see stale content.

Type hints and interfaces: see `lib/types.ts`. keep JSON/front-matter aligned with those interfaces to pass validation.

---

## Development tips & gotchas

- Server-only modules: code that reads the filesystem (fs) must run only on server components or API routes. Don't import server-only modules into client components.
- New content not showing:
  - restart dev server, or call `contentManager.clearCache()`, or wait up to CACHE_TTL (5 minutes).
  - Ensure `published: true` (or omit; default is true).
  - Check JSON validity / front-matter correctness.
- Local images: put them in `public/images/` and reference as `/images/...`.
- Read time: auto-calculated if `readTime` not provided.

---

## Security & Middleware

middleware.ts enforces:
- Security headers and CSP (X-XSS-Protection, X-Content-Type-Options, Content-Security-Policy, Referrer-Policy, Permissions-Policy, HSTS in prod).
- Simple in-memory rate limiting:
  - default: 100 requests per 15 min per IP
  - API routes: 50 requests per hour per IP
  - Store is in-memory — suitable for demos. In production, use Redis or a managed store.
- Bot detection & allowlist for common legitimate crawlers (Google, Bing, DuckDuckGo, etc.).
- Blocks suspicious requests (path traversal, injection patterns).

Production recommendations:
- Replace in-memory rate limiter with Redis.
- Review and tune CSP before enabling third-party scripts/analytics.
- Keep NODE_ENV=production to enable HSTS header.
- Add WAF/CDN protections where appropriate.

---

## Next.js & Deployment notes

Important flags in next.config.mjs:
- trailingSlash: true (URLs include trailing slash)
- images.unoptimized: true by default (for static-export compatibility). For Vercel SSR, set `unoptimized: false` and add allowed domains.
- webpack client fallback set to avoid bundling server modules (fs/path/crypto) into client bundle.

Deployment options:
- Vercel (recommended): native Next.js support, image optimization, automatic HTTPS.
- Netlify, Railway, Render, Fly.io — see PRODUCTION.md for provider-specific notes.

Static export caveat:
- This app reads files at runtime. A pure static export may require pre-generating pages into `out/` or bundling content into the build.

Environment variables:
- `.env.local` can include:
  - SITE_NAME, SITE_URL (defaults present in next.config.mjs and lib/config.ts)
- Set env vars in your hosting provider for production builds.

---

## Troubleshooting (common issues)

- Build fails because of server-only imports:
  - Ensure fs/path imports are used only in server code (server components or API routes).
- Content not visible:
  - Check `published` field, filename slug, JSON syntax, and permissions.
- Rate limit locally:
  - Middleware uses X-Forwarded-For; in some environments IP may be `unknown`. You can disable middleware in dev or adjust configuration for local testing.

---

## Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feature/my-change`
3. Make changes, run locally: `npm run dev`
4. Commit & push, open a PR

When adding content:
- Copy templates (`content/blog/_template-blog-post.md`, `content/projects/_template-project.json`)
- Follow categories and tags defined in `lib/config.ts -> contentCategories`
- Keep content JSON/front matter aligned with `lib/types.ts` to satisfy validation

---

## Files of interest (quick reference)
- content templates: `content/blog/_template-blog-post.md`, `content/projects/_template-project.json`
- content APIs: `lib/content-loader.ts`, `lib/content-manager.ts`
- site/config: `lib/config.ts`
- types: `lib/types.ts`
- middleware: `middleware.ts`
- next config: `next.config.mjs`
- global styles & layout: `app/layout.tsx`, `app/globals.css`, `tailwind.config.js`

---

## License

This project is provided under the MIT License. See LICENSE in repository.

---

If you want, I can:
- Add a short automation script to pre-render content for static export.
- Add example unit tests for lib/content-manager.ts.
- Create a sample GitHub Actions workflow for CI builds.