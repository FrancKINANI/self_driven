# 🚀 Production Deployment Guide

This guide explains how to deploy the SelfDriven.ai portfolio to production and how to operate it safely.

## ✅ Prerequisites

- Node.js **18+**
- npm, pnpm, or yarn
- A hosting provider (Vercel, Netlify, Railway, or self-hosted Node)

## 🔐 Environment Variables

Create a `.env.local` file locally and set production values in your hosting provider:

```env
SITE_NAME=SelfDriven.ai
SITE_URL=https://your-domain.com
```

> **Note:** `SITE_URL` is used for canonical links and SEO metadata.

## 🧱 Build & Run (Self-Hosted)

```bash
npm install
npm run build
npm start
```

This runs the server in production mode on port **3000** by default. You can configure a reverse proxy (Nginx, Caddy, or Traefik) to expose the site on ports 80/443.

## ☁️ Vercel (Recommended)

1. Push your repo to GitHub/GitLab.
2. Import the repo into Vercel.
3. Set environment variables in **Project → Settings → Environment Variables**.
4. Deploy.

Vercel automatically handles HTTPS and edge caching.

## ☁️ Netlify

1. Connect your Git repo.
2. Set **Build Command**: `npm run build`
3. Set **Publish Directory**: `.next` (SSR requires Netlify’s Next.js runtime).
4. Add environment variables.

## ☁️ Railway / Render / Fly.io

1. Create a new Node service.
2. Set **Start Command**: `npm start`
3. Add environment variables.
4. Expose port **3000**.

## 🔒 Security Checklist

- ✅ Security headers and CSP are enforced in `middleware.ts`.
- ✅ Rate limiting is enabled by default (in-memory).
- ✅ Bot detection is enabled for API routes.

### Recommended Production Hardening

- Use a **managed rate limit store** (Redis) if traffic increases.
- Set **WAF rules** if exposing public APIs.
- Keep `NODE_ENV=production`.

## 📦 Content Publishing Workflow

You can publish content without redeploying by adding files in `content/` (if your hosting supports filesystem changes).  
If you deploy via Git, update content and push a commit.

For more details and templates, read [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

## 🧪 Validate Before Launch

Run the checks below before production:

```bash
npm run build
npm run lint
```

> If ESLint prompts for configuration, configure it once and commit the settings.

## 🧩 CDN & Caching Notes

- Static assets are cached with **1 year** max-age.
- API routes have **no-cache** headers.
- Images are optimized by Next.js automatically.

## 🆘 Troubleshooting

**Build fails due to fonts**  
If external fonts cannot be fetched, use the local fallbacks defined in `app/globals.css`.

**Content not visible**  
Check:
- `published: true`
- Valid JSON / front matter
- Correct file extension (`.md` for blog, `.json` for projects)

