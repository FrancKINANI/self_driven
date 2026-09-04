# 🚀 Production Deployment Guide

How the Julius · SelfDriven portfolio is built and deployed.

## ✅ Prerequisites

- Node.js **20.9+** (minimum for Next.js 16; Node 18 is not supported)
- npm
- A GitHub repository with Pages enabled (this repo: `FrancKINANI/self_driven`)

## 🔐 Environment Variables

All optional — sensible defaults are baked in (`app/layout.tsx` metadata):

```env
SITE_NAME=Julius · SelfDriven
SITE_URL=https://franckinani.github.io/self_driven
```

`SITE_URL` is used for SEO metadata (canonical links, Open Graph).

## 📦 Build

```bash
npm install
npm run build      # static export → out/
npm run lint       # eslint (flat config)
npm run typecheck  # tsc --noEmit
```

This project uses `output: "export"` — the result is **fully static** (`out/`). There is no server, middleware, or API layer at runtime, so a plain static host is all that's needed.

## ☁️ GitHub Pages (current setup)

Deployment is handled by `.github/workflows/nextjs.yml`:

1. On push to `main`, it installs deps and runs `next build`.
2. `actions/configure-pages@v5` injects the `basePath` (`/self_driven`) and disables server-side image optimization.
3. The `out/` directory is uploaded (`upload-pages-artifact`) and published (`deploy-pages`).

Live site: https://franckinani.github.io/self_driven/

To preview the production export locally:

```bash
npm run build
python3 -m http.server -d out 8899
# open http://localhost:8899
```

## ☁️ Other static hosts (Vercel / Netlify / etc.)

The site is a pure static export, so any static hosting works:

- **Vercel**: import the repo — `output: "export"` is detected automatically.
- **Netlify**: build command `npm run build`, publish directory `out`.
- **GitHub Pages alternative**: publish `out/` with any static-pages action.

> Note: `next start` does **not** work with `output: "export"` — serve the `out/` directory instead.

## 📦 Content Publishing Workflow

Content is read at **build time**. To publish content changes: edit files in `content/`, then commit and push — the workflow rebuilds and redeploys the static site. See CONTENT_GUIDE.md for templates and best practices.

## 🧪 Validate Before Launch

```bash
npm run build
npm run lint
npm run typecheck
```

## 🧩 Caching

- Static assets are served from the host's CDN (GitHub Pages CDN for this repo).
- Images are `unoptimized: true` (required for static export) — serve pre-sized PNGs from `public/covers/`.

## 🆘 Troubleshooting

**Fonts look wrong / fall back to system fonts**
Maple Mono is self-hosted via `@fontsource/maple-mono` (bundled into the export) — there is no external font CDN. Headings fall back to monospace, body to sans, so degradation is graceful.

**Content not visible**
Check:
- `published: true`
- Valid JSON / front matter
- Correct extension (`.md` for blog, `.json` for projects)
- Rebuild required (content is read at build time)

**Images missing after deploy**
Ensure paths are root-relative (`/covers/...`) so the injected `/self_driven` basePath resolves them — the CI export adds the prefix automatically.