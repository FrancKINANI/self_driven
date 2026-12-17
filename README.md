# Julius · SelfDriven — Portfolio

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/julius-logo-dark.png">
  <img src="public/brand/julius-logo-light.png" alt="Julius · SelfDriven" width="360">
</picture>

A portfolio for **Julius** ([GitHub: FrancKINANI](https://github.com/FrancKINANI)) — a self-driven developer focused on AI, edge intelligence, and robotics. Built with **Next.js 16 (App Router) + React 19**, TypeScript, and Tailwind CSS. Content is file-based: blog posts live as Markdown in `content/blog/`, projects as JSON in `content/projects/`. Push to `main` → GitHub Actions rebuilds and deploys the static export to GitHub Pages.

---

## Quick Links
- Content: `content/` (`content/blog/`, `content/projects/`)
- Templates: `content/blog/_template-blog-post.md`, `content/projects/_template-project.json`
- Content loader: `lib/content-loader.ts`, types: `lib/types.ts`
- Next config: `next.config.mjs`
- Production guide: `PRODUCTION.md`
- Content guide: `CONTENT_GUIDE.md`
- Cover art generator: `scripts/generate-covers.py`

---

## Quick Start

Prerequisites
- Node.js **20.9+** (required by Next.js 16)
- npm

```bash
git clone https://github.com/FrancKINANI/self_driven.git
cd self_driven
npm install
npm run dev        # http://localhost:3000
```

Build & lint:
```bash
npm run build
npm run lint
npm run typecheck  # tsc --noEmit
```

This project uses `output: "export"` (fully static). To preview the production export locally, serve the `out/` directory:

```bash
npm run build
python3 -m http.server -d out 8899
# open http://localhost:8899
```

---

## Project Overview

Key ideas
- **File-based CMS**: posts in `content/blog/*.md`, projects in `content/projects/*.json`. Filename (minus extension) becomes the slug.
- **Static export**: everything is read at build time by `lib/content-loader.ts`. No server, middleware, or API layer.
- **Design**: light editorial identity — warm paper, graphite copy, a restrained terracotta accent. Sans-serif for titles and body; Maple Mono (self-hosted via `@fontsource/maple-mono`) only for metadata, dates and technical labels. Includes a light/dark theme toggle with a persisted preference and a follow-system mode (`prefers-color-scheme`).
- **Brand assets**: `app/icon.png` + `app/apple-icon.png` (terracotta monogram), `public/brand/julius-logo-light.png` / `-dark.png` (README lockup) and `app/opengraph-image.png` (1200×630 social card) match the editorial theme.
- **Cover art**: every project and blog post uses a generated cover in `public/covers/` (1200×800 PNG), labelled as concept art on detail pages. Regenerate with `scripts/generate-covers.py`.
- **Content validation**: published projects and notes are validated at build time in `lib/content-loader.ts`; a malformed entry fails the build with the file and field to fix.

Core stack
- Next.js 16 (App Router, Turbopack, static export) + React 19
- TypeScript
- Tailwind CSS (`tailwind.config.js`, `app/globals.css`)
- gray-matter for Markdown front matter

---

## Routes

| Route | Content |
|---|---|
| `/` | Home: introduction, three selected projects, recent notes, short about + contact |
| `/projects` | Selected work, searchable archive with cards/list toggle (`building`/`prototype`/`completed`), roadmap (`planned`) and reference studies (`study`) |
| `/future-projects` | Legacy redirect to `/projects/#roadmap` |
| `/blog` | Notes (from `content/blog/`) with category filter |
| `/research` | Lab notes and sources behind the projects and notes |
| `/about`, `/contact` | Background, selected projects and GitHub contact |

---

## Content Authoring

Full details (front matter, JSON schema, best practices) in **CONTENT_GUIDE.md**. The short version:

- **Blog**: `content/blog/my-post.md` → `/blog/my-post`. Front matter requires `title`, `date` (YYYY-MM-DD), `category` and `description` or `excerpt`; `image: "/covers/my-post.png"` for an existing cover file.
- **Projects**: `content/projects/cool-project.json` → `/projects/cool-project`. `status` is one of `planned`, `building`, `prototype`, `completed` or `study`; planned ideas appear in the roadmap, reference studies in their own section, and the rest in the archive.
- `published: false` hides any item.
- Templates: `content/blog/_template-blog-post.md`, `content/projects/_template-project.json`.

Cover images: put PNGs in `public/covers/` and reference as `/covers/<slug>.png`. The generator (`scripts/generate-covers.py`) produces branded concept-art covers — add a `VARIANTS`/`BLOG_VARIANTS` entry per new slug, then rasterize with `rsvg-convert`.

---

## Development tips & gotchas

- Filesystem reads (`fs`) must stay in **server components** — don't import `lib/content-loader.ts` into client components.
- New content requires a fresh build (content is read at build time). Restart `npm run dev` or rebuild.
- Ensure `published: true` (or omit — default is true) and valid JSON / front matter.
- Images use plain `<img>` tags via `components/ui/SafeImage.tsx`, with `lib/base-path.ts` baking in `NEXT_PUBLIC_BASE_PATH` (CI sets it to `/self_driven`); always use root-relative paths like `/covers/...`.

---

## Deployment

GitHub Pages via GitHub Actions — see `.github/workflows/nextjs.yml`:

1. On push to `main`, the workflow installs deps with `npm ci` and runs `npm run build` on Node 24 (which also triggers the `postbuild` sitemap and RSS scripts).
2. `actions/configure-pages@v6` injects the `basePath` (`/self_driven`) and sets `NEXT_PUBLIC_BASE_PATH` for asset paths; the workflow also disables image optimization for the static export.
3. `out/` is uploaded with `upload-pages-artifact` and published by `deploy-pages`.

Live site: https://franckinani.github.io/self_driven/

The canonical origin and base path are defined in `lib/site.ts`; there are no required runtime environment variables. `NEXT_PUBLIC_BASE_PATH` is optional locally and set by CI during deployment.

---

## Troubleshooting

- **Build fails on server-only imports**: keep `fs`/`path` usage in server components/pages only.
- **Content not visible**: check `published`, filename slug, valid JSON/front matter, and that the cover exists in `public/covers/`; invalid published content fails the build with the exact file and field.
- **Fonts render inconsistently**: Maple Mono is self-hosted (`@fontsource/maple-mono`) — no external font CDN dependency; titles and body fall back to sans, metadata to monospace.

---

## License

MIT — see `LICENSE`.