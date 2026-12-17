# Production Deployment Guide

How the Julius · SelfDriven portfolio is built and deployed.

## Prerequisites

- Node.js **20.9+** (minimum for Next.js 16; CI uses Node 24)
- npm
- A GitHub repository with Pages enabled (this repo: `FrancKINANI/self_driven`)

## Environment Variables

There are no required runtime environment variables. The canonical public URL lives in `lib/site.ts`, and the only build-time variable is optional locally:

```env
NEXT_PUBLIC_BASE_PATH=/self_driven   # set by CI for GitHub Pages asset paths
```

`SITE_URL` is not read from the environment; edit `lib/site.ts` if the canonical origin/base path changes.

## Build

```bash
npm install
npm run build      # static export → out/ + postbuild sitemap.xml and rss.xml
npm run lint       # eslint (flat config)
npm run typecheck  # tsc --noEmit
```

This project uses `output: "export"` — the result is **fully static** (`out/`). There is no server, middleware, or API layer at runtime, so a plain static host is all that's needed. Published content is validated at build time; invalid projects or notes fail the build with the file and field to fix.

## GitHub Pages (current setup)

Deployment is handled by `.github/workflows/nextjs.yml`:

1. On push to `main`, it installs deps with `npm ci` and runs `npm run build` on Node 24.
2. `actions/configure-pages@v6` injects the `basePath` (`/self_driven`); the workflow also sets `NEXT_PUBLIC_BASE_PATH` for asset paths.
3. The `out/` directory is uploaded (`upload-pages-artifact`) and published (`deploy-pages`).
4. `npm run build` runs the `postbuild` hook that writes `sitemap.xml` and `rss.xml` into `out/`.

Live site: https://franckinani.github.io/self_driven/

To preview the production export locally:

```bash
npm run build
python3 -m http.server -d out 8899
# open http://localhost:8899
```

## Other static hosts (Vercel / Netlify / etc.)

The site is a pure static export, so any static hosting works:

- **Vercel**: import the repo — `output: "export"` is detected automatically.
- **Netlify**: build command `npm run build`, publish directory `out`.
- **GitHub Pages alternative**: publish `out/` with any static-pages action.

> Note: `next start` does **not** work with `output: "export"` — serve the `out/` directory instead.

## Content Publishing Workflow

Content is read at **build time**. To publish content changes: edit files in `content/`, then commit and push — the workflow rebuilds and redeploys the static site. See CONTENT_GUIDE.md for templates, statuses and validation rules.

## Validate Before Launch

```bash
npm run build
npm run lint
npm run typecheck
```

## Caching

- Static assets are served from the host's CDN (GitHub Pages CDN for this repo).
- Images are pre-sized local assets from `public/covers/` and `public/diagrams/`, rendered with plain `<img>`/`iframe` and basePath-aware URLs.

## Troubleshooting

**Fonts look wrong / fall back to system fonts**
Maple Mono is self-hosted via `@fontsource/maple-mono` (bundled into the export) — there is no external font CDN. Titles and body fall back to sans-serif, metadata to monospace, so degradation is graceful.

**Content not visible**
Check:
- `published: true`
- Valid JSON / front matter and required fields
- Correct extension (`.md` for blog, `.json` for projects)
- Rebuild required (content is read at build time)
- Check the build log for validation errors naming the file and field

**Images missing after deploy**
Ensure paths are root-relative (`/covers/...`, `/diagrams/...`) and `NEXT_PUBLIC_BASE_PATH` is set to `/self_driven` in CI so `lib/base-path.ts` prefixes `<img>`, iframe and RSS URLs correctly.
