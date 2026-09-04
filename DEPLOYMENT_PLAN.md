# GitHub Pages Deployment — self_driven

## Project Overview
- **Framework**: Next.js 16 (App Router, `output: "export"`) + React 19 — **Node.js 20.9+ required**
- **Remote**: `origin` → `https://github.com/FrancKINANI/self_driven.git`
- **Branch**: `main`
- **Site**: https://franckinani.github.io/self_driven/

## How It Deploys (current, working)

The repo uses the **GitHub Actions Pages workflow** (`.github/workflows/nextjs.yml`) — no `gh-pages` branch, no `gh-pages` package, no committed `docs/` output:

1. Push to `main` triggers the workflow.
2. `actions/setup-node` (Node 20), `npm ci`, then `next build` (Turbopack).
3. `actions/configure-pages@v5` injects the `basePath` (`/self_driven`) + disables image optimization for the static export.
4. `out/` is uploaded via `upload-pages-artifact` and published via `deploy-pages`.
5. GitHub Pages serves the site at `/self_driven/`.

### Key facts

- **`output: "export"`** in `next.config.mjs` → fully static site in `out/`. No server, middleware, or API layer runs (the old `middleware.ts` / `app/api` were removed — they never functioned on static hosting).
- **Images**: `next/image` with `unoptimized: true`; all covers are local `public/covers/*.png` referenced root-relative (`/covers/...`) so the injected basePath resolves.
- **Fonts**: Maple Mono self-hosted via `@fontsource/maple-mono` — no external font CDN.
- **Trailing slashes**: `trailingSlash: true` — links include the `/`.

## Local preview of the production export

```bash
npm run build
python3 -m http.server -d out 8899
# open http://localhost:8899
```

(Dev server: `npm run dev` → http://localhost:3000.)

## Scratchpad (historical)

Earlier approaches that are **no longer used**:
- `gh-pages` package + `gh-pages` branch (see old `deploy` script) — replaced by the Actions Pages workflow.
- Committing `docs/` as the publish directory — superseded by `out/` from CI; `docs/` was untracked and removed from the repo.
- `deploy.yml` workflow — deleted; `nextjs.yml` is the active one.

## Checklist after deploy

- [ ] https://franckinani.github.io/self_driven/ loads
- [ ] All routes return 200: `/`, `/projects/`, `/future-projects/`, `/blog/`, `/about/`, `/contact/`
- [ ] Navigation works on every page (global header/footer)
- [ ] Covers render on project + blog cards and detail pages
- [ ] No external image/font requests (covers + Maple Mono are self-hosted)

## Troubleshooting

- **404 on refresh / deep link**: `trailingSlash: true` + exported `404.html`; GitHub Pages serves SPA-style routes from generated HTML. If a route 404s, rebuild and redeploy.
- **Images not loading after deploy**: make sure paths are root-relative (`/covers/...`), not absolute URLs to the repo.
- **Build fails in CI but passes locally**: confirm the lockfile is committed (`package-lock.json`) and Node version in CI is 20.9+.