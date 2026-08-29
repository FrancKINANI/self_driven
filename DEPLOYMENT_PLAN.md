# GitHub Pages Deployment Plan for self_driven (readdy-site)

## Project Overview
- **Framework**: Next.js 14.2.31
- **Current Remote**: `origin` → `https://github.com/FrancKINANI/self_driven.git`
- **Current Branch**: `main`
- **Project Type**: Portfolio/Site with blog, projects, about, contact pages

## Deployment Approach
**Recommended**: Use `next build` + `gh-pages` package to deploy the built output to the `gh-pages` branch.

This approach:
- Preserves dynamic Next.js features (API routes, SSR where needed)
- Generates static HTML in `out/` directory
- deploys to `https://FrancKINANI.github.io/self_driven/`
- Uses GitHub Actions for automated deployment on push

## Step-by-Step Plan

### Step 1: Install the `gh-pages` package
```bash
npm install --save-dev gh-pages
```

### Step 2: Add deployment scripts to package.json
Update the `"scripts"` section in `/home/julius/lab/self_driven/package.json`:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "deploy": "next build && npx gh-pages -d out",
  "predeploy": "next build"
}
```

### Step 3: Configure next.config.mjs for static export
Uncomment and update the `output` configuration:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",  // ADD: Enable static export
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  
  // ... rest of config
};
```

**Important**: Since we're using static export, we need to handle:
- **Image optimization**: Already configured with `unoptimized: true`
- **Domain**: Add your custom domain if needed (create `CNAME` file)
- **404 handling**: GitHub Pages with static export requires `_redirects` file

### Step 4: Create `_redirects` file (for client-side routing)
Create `/home/julius/lab/self_driven/out/_redirects` with:
```
/* /index.html 200
```
This ensures SPA routing works on GitHub Pages.

Alternatively, add this to the `out/` directory after building.

### Step 5: Add GitHub Actions workflow
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install dependencies
        run: npm ci

      - name: Build application
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
          keep_files: true
          silent: true
```

### Step 6: Initialize deployment (first time only)
```bash
# Add the gh-pages branch tracking
npm run build

# Deploy initially
npx gh-pages -d out
```

### Step 7: Push and verify
```bash
git add .
git commit -m "Add deployment configuration"
git push origin main
```

After the push, GitHub Actions will automatically deploy to GitHub Pages.

### Step 8: Verify deployment
Visit: `https://FrancKINANI.github.io/self_driven/`

## Configuration Details

### next.config.mjs Adjustments
```javascript
const nextConfig = {
  output: "export",  // Enables next build to generate static HTML in out/
  
  // Keep these for GitHub Pages compatibility:
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  
  images: {
    unoptimized: true,  // Critical for static export
    domains: ['readdy.ai'],
    // ... rest of image config
  },
  
  typescript: {
    // ignoreBuildErrors: true,  // Optional: remove comment if you want build errors to fail the build
  },
};
```

### CNAME file (optional)
Create `/home/julius/lab/self_driven/CNAME` with your custom domain:
```
self_driven.github.io
```
Or:
```
readdy.ai
```

### Post-Deployment Checklist
- [ ] Visit the GitHub Pages URL and verify all pages load
- [ ] Test navigation between pages (about, blog, projects, contact)
- [ ] Check mobile responsiveness
- [ ] Verify API routes (if any are used - they won't work with pure static export)
- [ ] Set up custom domain if desired (via GitHub Pages settings)
- [ ] Configure HTTPS (automatic with GitHub Pages)

## Alternative: Full GitHub Actions Workflow
The `.github/workflows/deploy.yml` workflow above handles everything automatically:
1. On every push to `main`, it builds the app
2. Deploys the `out/` directory to the `gh-pages` branch
3. Your site is live at `https://<username>.github.io/<repo>/`

## Notes
- **Static Export Trade-off**: With `output: "export"`, all pages are pre-rendered as static HTML. This means:
  - ✅ Faster load times
  - ✅ Better SEO out of the box
  - ✅ Simple deployment
  - ❌ API routes won't work (they'll return 404)
  - ❌ `next/image` requires `unoptimized: true`
  
- If you need dynamic functionality (API routes, server-side rendering), consider using the `gh-pages` package without `output: "export"`, but the workflow becomes more complex.

## Troubleshooting
- **404 on refresh**: Ensure `_redirects` file is in `out/` directory
- **Images not loading**: Verify `unoptimized: true` is set and image domains are correct
- **Build errors**: Run `npm run build` locally first to identify issues
- **Custom domain**: Add `CNAME` file and configure in GitHub Pages settings