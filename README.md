# SelfDriven.ai — Portfolio (improved documentation)

A modern, dynamic portfolio website for an anonymous tech creator specializing in AI, robotics, and blockchain projects. Built with Next.js (App Router), TypeScript and Tailwind CSS. This document focuses on practical, copy-paste-ready guidance for running the site and authoring content.

<img src="https://readdy.ai/api/search-image?query=modern%20developer%20portfolio%20site&width=1200&height=300" alt="SelfDriven.ai banner">

---

## Quick Links

- Code: repository root
- Content folder: `content/` (`content/blog/`, `content/projects/`)
- Config: `lib/config.ts`
- Content APIs: `lib/content-loader.ts`, `lib/content-manager.ts`
- Types: `lib/types.ts`
- Security middleware: `middleware.ts`
- Next config: `next.config.mjs`
- Templates: `content/blog/_template-blog-post.md`, `content/projects/_template-project.json`

---

## Quick Start

Prerequisites
- Node.js 18+
- npm (or yarn/pnpm)

Install & run locally:

```bash
git clone https://github.com/FrancKINANI/self_driven.git
cd self_driven
npm install
npm run dev        # Runs Next.js dev server at http://localhost:3000
```

Build and start (production):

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

- File-based CMS:
  - Blog posts are Markdown files in `content/blog/` (`*.md`).
  - Projects are JSON files in `content/projects/` (`*.json`).
  - Filenames become slugs used in routes (e.g., `content/blog/hello-world.md` -> `/blog/hello-world`).
- Dynamic loading:
  - `lib/content-loader.ts` provides simple read helpers for static-like usage.
  - `lib/content-manager.ts` provides a cached, validated, and richer API for filters, search, and metadata.
- Security & performance:
  - `middleware.ts` implements security headers, simple rate limiting, bot detection, and cache headers.
- Styling:
  - Tailwind CSS is the styling utility. See `tailwind.config.js` and `app/globals.css`.

---

## Content Authoring

Two supported content types: Blog posts (Markdown) and Projects (JSON).

### Blog posts — front matter (recommended fields)

Copy the template: `content/blog/_template-blog-post.md` into `content/blog/your-post-slug.md` and edit.

Minimum recommended front matter and types (YAML front-matter):

```yaml
---
title: "Your Blog Post Title"
date: "2024-01-01"
tags: ["AI", "Learning"]
category: "Technical"
featured: false
published: true
description: "Short description for SEO and previews"
image: "https://example.com/image.jpg"
readTime: "5 min read"   # optional (auto-calculated if omitted)
---
```

Important notes:
- Slug is derived from the filename: `my-new-post.md` => `/blog/my-new-post`.
- If `published: false`, the content loader will mark it as unpublished.
- Body supports standard Markdown features: headings, lists, code blocks, images.
- `excerpt` can be provided in front matter or will be calculated.

Example minimal file: `content/blog/my-first-post.md`

```markdown
---
title: "My First Post"
date: "2024-02-01"
tags: ["beginner", "ai"]
category: "Personal"
published: true
description: "Short description"
---

# My First Post

Write your post here...
```

Template and sample posts are included in `content/blog/`.

---

### Projects — JSON schema

Copy `content/projects/_template-project.json` to `content/projects/my-project.json` and edit.

Essential fields (example and explanation):

```json
{
  "title": "Project Title",
  "description": "Short description",
  "date": "2024-01-01",
  "tags": ["Robotics","AI"],
  "tech": ["ROS2", "Python"],
  "github": "https://github.com/you/project",
  "live": "https://project-demo.com",
  "impact": "Key outcome or metric",
  "status": "completed",   // completed | in-progress | planned
  "category": "Robotics",
  "featured": false,
  "published": true,
  "image": "https://example.com/image.jpg",
  "screenshots": ["/images/projects/your-project/s1.png"],
  "features": ["Feature 1", "Feature 2"],
  "challenges": ["Challenge 1"],
  "learnings": ["Learning 1"]
}
```

Notes:
- Filename -> slug: `my-project.json` -> `/projects/my-project`.
- `id` and `slug` fields are optional. If missing, the loader uses the filename for `id` and `slug`.
- `published: false` hides a project from public lists.

Example project included: `content/projects/sample-project.json`.

---

## Programmatic API

Two approaches exist in `lib/`:

1. Simple loader helpers (filesystem-based):
   - `getAllBlogPosts(): Promise<BlogPost[]>`
   - `getBlogPost(slug: string): Promise<BlogPost | null>`
   - `getAllProjects(): Promise<Project[]>`
   - `getProject(slug: string): Promise<Project | null>`
   - Implemented in `lib/content-loader.ts`.

2. ContentManager (richer, validated, cached API):
   - Singleton: `import { contentManager } from 'lib/content-manager'`
   - Methods:
     - `getAllBlogPosts(options?: FilterOptions & SortOptions): Promise<BlogPost[]>`
     - `getBlogPost(slug: string): Promise<BlogPost | null>`
     - `getAllProjects(options?: FilterOptions & SortOptions): Promise<Project[]>`
     - `getProject(slug: string): Promise<Project | null>`
     - `searchContent(query: string): Promise<SearchResult[]>`
     - `getContentMetadata(): Promise<ContentMetadata>`
     - `clearCache(): void`

FilterOptions (examples):
- `category?: string`
- `tags?: string[]`
- `featured?: boolean`
- `published?: boolean`
- `dateRange?: { start: string; end: string }`

SortOptions:
- `{ field: 'date' | 'title' | 'readTime', order: 'asc' | 'desc' }`

Example usage in a server component (Next.js App Router):

```ts
// app/projects/page.tsx (server component)
import { contentManager } from '../../lib/content-manager';

export default async function ProjectsPage() {
  const projects = await contentManager.getAllProjects({ published: true, field: 'date', order: 'desc' });
  return (
    <div>
      {projects.map(p => (
        <article key={p.id}>
          <h2>{p.title}</h2>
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

Caching:
- ContentManager caches reads for 5 minutes (CACHE_TTL). Call `contentManager.clearCache()` in development after adding files if cache causes stale reads.

Validation:
- The manager performs basic runtime validations for required fields and types (see `lib/content-manager.ts` and `lib/types.ts`).

---

## Routing & URLs

- Blog post route: `/blog/[slug]` (slug from filename, no extension).
- Project route: `/projects/[slug]`.
- If a requested slug is not found, Next.js will show the app's 404 page (`app/not-found.tsx`).

Examples:
- `content/blog/hello-world.md` -> `https://your-site.com/blog/hello-world`
- `content/projects/autonomous-robot.json` -> `https://your-site.com/projects/autonomous-robot`

---

## Configuration & Customization

Primary site config: `lib/config.ts` — controls:
- Site metadata and SEO defaults
- Navigation items
- Theme colors, fonts, border radius, shadows
- Content categories
- Feature flags (`featureFlags`) — enable/disable search, analytics, comments, etc.
- Performance settings (image sizes, cache durations, rate limits)

Environment variables:
- `.env.local` can include:
  - SITE_NAME, SITE_URL (these default in next.config.mjs and lib/config.ts)
  - NODE_ENV (development or production)

Tailwind:
- Customize `tailwind.config.js` and `app/globals.css`.
- The project includes Google fonts via `next/font/google` in `app/layout.tsx`.

Next.js:
- `next.config.mjs` currently sets `trailingSlash: true` and `unoptimized` images for static export compatibility.
- For SSR deployments (Vercel, Netlify, Railway), you can enable image optimization by adjusting `images.unoptimized`.

Theme example: change colors in `lib/config.ts -> themeConfig.colors`.

---

## Security & Middleware

`middleware.ts` implements:
- Security headers (CSP, XSS protections, Referrer-Policy).
- Rate limiting (in-memory; suitable for demo — use Redis in production).
- Bot detection with allowlist for common crawlers.
- Cache-Control headers for static assets & no-store for API routes.
- Suspicious request blocking for basic injection/path-traversal patterns.

Production considerations:
- Replace in-memory rate limiter with Redis or a proper rate-limiting service behind a CDN.
- Review CSP before adding third-party scripts or analytics.
- Keep `process.env.NODE_ENV` set to "production" on deployed servers to enable HSTS.

---

## Deployment Notes

- Recommended: Vercel for Next.js App Router apps (automatic builds from Git).
- Build & start commands:
  - `npm run build`
  - `npm start`
- Static export caveat:
  - The app relies on server-side file reads for dynamic content. If you need a pure static export, pre-generate content pages or export the `out/` folder after running a custom script to convert MD/JSON into static pages.
  - `next.config.mjs` contains comments and webpack fallbacks to help with static export issues (e.g., `fs` polyfills are disabled on client builds).

Image optimization:
- `images.unoptimized: true` is set for compatibility. If deploying to Vercel and you want optimized images, set `unoptimized: false` and add allowed domains.

---

## Troubleshooting & Tips

- New content not showing?
  - In dev mode: restart dev server or call `contentManager.clearCache()`.
  - Ensure `published: true` (or omit to default to true).
  - Check file permissions and valid front matter / JSON.
- Build fails due to server-only modules:
  - Ensure code that imports `fs` runs only on server components or in API routes.
- Rate limiting issues locally:
  - The in-memory limiter uses 'x-forwarded-for' header; in some dev environments IP may be `unknown`. You can disable middleware during local dev or adjust config.

Linting & types:
- Type hints are in `lib/types.ts`. Keep project and blog JSON fields aligned with the interfaces for type safety.

---

## Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feature/my-change`
3. Make changes, update docs/templates as needed
4. Run locally and verify: `npm run dev`
5. Commit & push, open a PR

When adding content:
- Copy templates from `content/blog/_template-blog-post.md` or `content/projects/_template-project.json`.
- Use semantic tags and categories defined in `lib/config.ts -> contentCategories`.

---

## Testing

There are no automated tests included by default. Recommended steps:
- Add unit tests for `lib/content-manager.ts` functions (validation, filters, search scoring).
- Create integration tests using Playwright or Cypress for routes and rendering.

---

## Files of interest (quick reference)

- Content templates:
  - `content/blog/_template-blog-post.md`
  - `content/projects/_template-project.json`
- Core libs:
  - `lib/content-loader.ts` — simple FS-based loaders
  - `lib/content-manager.ts` — validated / cached singleton API
  - `lib/config.ts` — site configuration and feature flags
  - `lib/types.ts` — TypeScript interfaces for content
- Security:
  - `middleware.ts`
- Framework:
  - `next.config.mjs`
  - `tailwind.config.js`
  - `app/layout.tsx`, `app/page.tsx`

---

## License

This project is licensed under MIT. See the LICENSE file in the repository.

---

## Final Tips

- Keep posts and projects small and focused — the site is designed for clear technical storytelling.
- Use the templates — they include recommended metadata for SEO and consistent rendering.
- If you need to integrate analytics or comments, prefer privacy-friendly and self-hosted solutions and update CSP accordingly.

If you'd like, I can:
- Convert the blog template into a shorter quick-start checklist file.
- Add sample unit tests for content-manager functions.
- Produce a small script to pre-render content into static pages for static export builds.

Happy building! 🚀