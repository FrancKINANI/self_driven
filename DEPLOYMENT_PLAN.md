# GitHub Pages Deployment — self_driven

## Project Overview
- **Framework**: Next.js 16 (App Router, `output: "export"`) + React 19 — **Node.js 20.9+ required** locally; CI uses Node 24
- **Remote**: `origin` → `https://github.com/FrancKINANI/self_driven.git`
- **Branch**: `main`
- **Site**: https://franckinani.github.io/self_driven/

## How It Deploys (current, working)

The repo uses the **GitHub Actions Pages workflow** (`.github/workflows/nextjs.yml`) — no `gh-pages` branch, no `gh-pages` package, no committed `docs/` output:

1. Push to `main` triggers the workflow.
2. `actions/setup-node` (Node 24) + `npm ci`, then `npm run build`.
3. `npm run build` runs `next build` and the `postbuild` hook (`scripts/generate-sitemap.ts`, `scripts/generate-rss.ts`) to write `out/sitemap.xml` and `out/rss.xml`.
4. `actions/configure-pages@v6` injects the `basePath` (`/self_driven`) and the workflow sets `NEXT_PUBLIC_BASE_PATH=/self_driven` for local asset resolution.
5. `out/` is uploaded via `upload-pages-artifact` and published via `deploy-pages`.
6. GitHub Pages serves the site at `/self_driven/`.

### Key facts

- **`output: "export"`** in `next.config.mjs` → fully static site in `out/`. No server, middleware, or API layer runs.
- **Images**: plain `<img>` through `components/ui/SafeImage.tsx`; `lib/base-path.ts` prepends `NEXT_PUBLIC_BASE_PATH`, so covers and the interactive diagram are referenced root-relative (`/covers/...`, `/diagrams/...`). `next/image` is not used.
- **Fonts**: Maple Mono is self-hosted via `@fontsource/maple-mono` for metadata/technical labels — no external font CDN. Titles and body use system sans-serif.
- **Brand assets**: `app/icon.png`, `app/apple-icon.png` and `app/opengraph-image.png` are bundled by Next's metadata file conventions.
- **Theme**: light/dark/system preference is applied client-side via `data-theme` on `<html>`; no server configuration is required.
- **Trailing slashes**: `trailingSlash: true` — exported paths end in `/`.

## Local preview of the production export

```bash
npm run build
python3 -m http.server -d out 8899
# open http://localhost:8899
```

To simulate the GitHub Pages asset prefix locally:

```bash
NEXT_PUBLIC_BASE_PATH=/self_driven npm run build
```

(Dev server: `npm run dev` → http://localhost:3000.)

## Scratchpad (historical)

Earlier approaches that are **no longer used**:
- `gh-pages` package + `gh-pages` branch — replaced by the Actions Pages workflow.
- Committing `docs/` as the publish directory — superseded by `out/` from CI; `docs/` is gitignored.
- `deploy.yml` workflow — deleted; `nextjs.yml` is the active one.

## Checklist after deploy

- [ ] https://franckinani.github.io/self_driven/ loads
- [ ] All routes return 200: `/`, `/projects/`, `/projects/<slug>/`, `/blog/`, `/blog/<slug>/`, `/research/`, `/about/`, `/contact/` (`/future-projects/` redirects to `/projects/#roadmap`)
- [ ] Navigation, theme toggle (light/dark/system) and keyboard focus work
- [ ] Selected work, archive filters, roadmap and reference studies render correctly
- [ ] Covers, favicon and Open Graph image load under `/self_driven/`
- [ ] `sitemap.xml` and `rss.xml` are present in the deployment
- [ ] No external image/font requests (covers + Maple Mono are self-hosted)

## Troubleshooting

- **404 on refresh / deep link**: `trailingSlash: true` + exported `404.html`; GitHub Pages serves generated HTML per directory. If a route 404s, rebuild and redeploy.
- **Images not loading after deploy**: make sure paths are root-relative (`/covers/...`), not absolute URLs to the repo, and that `NEXT_PUBLIC_BASE_PATH` is set in CI.
- **Build fails in CI but passes locally**: confirm the lockfile is committed (`package-lock.json`) and Node matches the workflow (Node 24 in CI, 20.9+ supported locally).
