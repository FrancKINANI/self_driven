# 📝 Content Management Guide

How to add and manage content in the Julius · SelfDriven portfolio. Content is file-based and read at **build time** — add a file, commit, push, and the GitHub Actions workflow rebuilds the site.

## 🎯 Quick Start

1. **Blog posts**: add `.md` files to `content/blog/`
2. **Projects**: add `.json` files to `content/projects/`
3. **URLs**: filenames become URLs (`my-post.md` → `/blog/my-post`, `cool-project.json` → `/projects/cool-project`)
4. **Cover images**: drop a PNG in `public/covers/` and reference it as `/covers/<slug>.png` (see "Cover Art" below)
5. **Preview**: `npm run dev`, or build + serve `out/`

## 📚 Blog Posts

### Creating a Blog Post

1. Copy `content/blog/_template-blog-post.md` (or the front matter below)
2. Write the body in Markdown (##/### headings, paragraphs, bullet/numbered lists, tables, blockquotes, fenced code blocks, inline code, bold/italic and safe links are supported; images and raw HTML are not rendered)
3. Preview with `npm run dev`, then commit and push to publish

### Front Matter

```yaml
---
title: "Detecting Ships From Space on an Edge CPU"  # Required
date: "2026-06-26"                                   # Required: YYYY-MM-DD
tags: ["Edge AI", "Computer Vision", "SAR"]          # Optional: list of strings
category: "Technical"                                # Required (drives the filter on /blog)
featured: false                                      # Optional: ★ featured badge on the card
published: true                                      # Optional (default true)
description: "SEO description"                       # Required unless excerpt is provided
image: "/covers/maritime-edge-ai-vessel-detection.png"  # Optional: must exist under public/
readTime: "8 min read"                               # Optional: auto-calculated if omitted
excerpt: "Preview text for cards"                    # Optional (also satisfies description)
project: "industrial-anomaly-detection"              # Optional: related project slug
---
```

### Example: `content/blog/hello-world.md`

```markdown
---
title: "Hello World: Meet Julius"
date: "2026-08-30"
tags: ["Personal", "AI", "Robotics"]
category: "Personal"
featured: true
published: true
description: "A real introduction: who I am, why this site exists, and what I am building."
image: "/covers/hello-world.png"
readTime: "4 min read"
excerpt: "After years of building in private, this site is where I introduce myself properly."
---

## Why this site exists

...body in Markdown...
```

## 🚀 Projects

### Creating a Project

1. Copy `content/projects/_template-project.json`
2. Fill in the fields below
3. **`status` decides where it appears**:
   - `"building"` / `"prototype"` / `"completed"` → listed in the archive on `/projects`
   - `"planned"` → listed in the roadmap section on `/projects/#roadmap` (never mixed into built work)
   - `"study"` → listed as a reference study of a third-party project

### Example: `content/projects/maritime-edge-ai-intel-platform.json`

```json
{
  "title": "Maritime Edge AI - Vessel Detection Platform",
  "description": "Sentinel-1 SAR vessel detection on CPU-only edge hardware with an INT8-quantized YOLOv8 detector.",
  "date": "2026-06-01",
  "tags": ["Computer Vision", "SAR", "Edge AI"],
  "tech": ["Python", "YOLOv8", "FastAPI", "ONNX Runtime"],
  "github": "https://github.com/FrancKINANI/maritime-edge-ai-intel-platform",
  "impact": "Detects vessels from real Sentinel-1 imagery on constrained edge hardware.",
  "status": "building",
  "category": "Computer Vision",
  "featured": true,
  "published": true,
  "image": "/covers/maritime-edge-ai-intel-platform.png",
  "features": ["...", "..."],
  "challenges": ["...", "..."],
  "learnings": ["...", "..."]
}
```

Key fields:

| Field | Notes |
|---|---|
| `title`, `description`, `category`, `impact` | Required strings (cards, detail pages, SEO) |
| `date` | Required `YYYY-MM-DD` |
| `tags`, `tech` | Required non-empty lists of strings |
| `status` | Required: `planned` \| `building` \| `prototype` \| `completed` \| `study` — controls where the entry appears and which badge it shows |
| `github` | Optional http(s) URL to the repo (omit instead of leaving empty) |
| `live`, `demo` | Optional http(s) URLs |
| `image` | Optional cover path; must exist under `public/` (e.g. `/covers/<slug>.png`) |
| `diagram`, `screenshots` | Optional local asset paths under `public/` |
| `focus`, `signature`, `featured`, `published`, `repoPrivate`, `blog` | Optional metadata; `blog` must reference an existing note slug |
| `problem`, `system`, `constraints`, `decisions`, `evaluation`, `failureModes`, `limitations`, `features`, `challenges`, `learnings` | Optional detail-page sections |

Notes:
- `id` and `slug` are optional; the loader uses the filename if missing.
- Published content is validated at build time: invalid JSON, missing required fields, a bad date/status, a missing cover/screenshot or a broken `blog`/`project` link fails the build with the file name and exact field to fix.
- Leave optional fields out instead of setting them to an empty string (for example `"github": ""`).

## 🎨 Cover Art

All covers live in `public/covers/` as 1200×800 PNGs, generated by `scripts/generate-covers.py` as branded concept art with technical labels. They are illustrations, not screenshots, and detail pages label them as such. To add art for a new slug:

1. Add a `VARIANTS` (projects) or `BLOG_VARIANTS` (blog) entry in `scripts/generate-covers.py`, reusing an existing motif function or writing a new one.
2. Generate and rasterize:

```bash
python3 scripts/generate-covers.py /tmp/svg
for f in /tmp/svg/*.svg; do rsvg-convert -w 1200 -h 800 "$f" -o "public/covers/$(basename "$f" .svg).png"; done
```

3. Reference it as `/covers/<slug>.png` in the front matter / JSON.

## 🔧 Gotchas

- **Build-time content**: new/edited files only appear after a rebuild (restart `npm run dev` or push to trigger CI).
- **`published: false`** hides an item everywhere (homepage, lists, detail pages).
- **Featured**: `featured: true` adds a `★ featured` chip on blog cards.
- **Categories**: keep them consistent so the `/blog` filter stays tidy (see existing posts).

## 🆘 Common Issues

- **File not loading?** Check extension (`.md` / `.json`), `published: true`, valid JSON/front matter, and slug-friendly filenames.
- **Broken image?** Confirm the PNG exists in `public/covers/` and the field is `/covers/<filename>.png` (root-relative — the deploy basePath is injected automatically).
- **Content not updating?** Trigger a rebuild — content is read at build time.