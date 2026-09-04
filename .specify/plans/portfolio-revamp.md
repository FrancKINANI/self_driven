# Plan: Portfolio Revamp — Complete ✅

## Overview
- **Objective**: Rebrand from the fictional "SelfDriven.ai anonymous" persona to the real identity **Julius · SelfDriven**, feature real GitHub projects, modernize the stack, and build a distinctive terminal-themed UI. **All steps completed.**
- **Scope**: Content, branding, Next.js 16 upgrade, design system, cover art, docs, security/cleanup.

## Steps (all done)
1. ✅ Rebrand to "Julius · SelfDriven" + real GitHub `https://github.com/FrancKINANI` (Header, Hero, Footer, About, Contact, metadata, README).
2. ✅ Add 6 real project JSONs from actual repo READMEs; flip 7 fictional projects to `planned`.
3. ✅ Rewrite the blog: 7 real posts, incl. `why-i-build-in-public` (rewrite of the "stay anonymous" post).
4. ✅ Fix loaders: skip `_` templates, honor `published: false`; fix `/project` → `/projects` card link bug.
5. ✅ **Upgrade to Next.js 16.3.4 + React 19**: async params, server components for content pages, Turbopack, ESLint 9 flat config, `next.config.mjs` cleanup.
6. ✅ Remove dead runtime layer (middleware, `/api`, SearchBar, content-manager, config, utils) + scaffold leftovers (prmpt.yaml, vercel.json, duplicate next.config.ts).
7. ✅ Design system: Maple Mono headings + sans body (self-hosted via @fontsource), animated hero, marquee, glass header, compact footer, terminal-window cards, custom covers for 13 projects + 7 posts, mobile hardening.
8. ✅ Docs rewritten (README, PRODUCTION, CONTENT_GUIDE, DEPLOYMENT_PLAN); repo hygiene (gitignore, untrack artifacts).
9. ✅ Security/cleanup: `npm audit fix` → 0 vulnerabilities; trimmed unused types (15 → 3); deleted dead components/files; package renamed `readdy-site` → `self-driven-portfolio`.
10. ✅ Final verification: build, lint (0/0), typecheck, audit, all routes 200.

## Dependencies
- `@fontsource/maple-mono` (self-hosted font). No other new runtime deps.

## Risks & Mitigations
- Static export means no middleware/API — removed rather than ported (they never ran on GitHub Pages).
- `next start` doesn't work with `output: "export"` — docs updated to serve `out/` instead.
- Maple Mono isn't on Google Fonts — self-hosted to avoid a silent 404.

## Success Criteria (met)
- `npm run build` passes (7 blog + 13 project routes); lint 0 errors/0 warnings; typecheck clean; `npm audit` 0 vulnerabilities.
- No `selfdriven.ai` / `hello@selfdriven` / `readdy.ai` references left in source or docs.
- All pages render the global nav/footer; covers served from `/covers/`; preview server verified.