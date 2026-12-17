---
title: "Note title"
date: "2026-12-17"
tags: ["Evaluation", "Machine Learning"]
category: "Technical"
featured: false
published: false
description: "One-sentence summary used for SEO and previews."
image: "/covers/hello-world.png"
readTime: "5 min read"
excerpt: "Short preview text for cards."
---

The filename (without `.md`) becomes the URL slug: `my-note.md` → `/blog/my-note`.

## Front Matter Fields

- **title** (required): the note title
- **date** (required): publication date in `YYYY-MM-DD`
- **category** (required): drives the category filter on `/blog`
- **description** or **excerpt** (at least one required): summary for SEO and cards
- **tags**: optional list of strings
- **featured**: optional boolean
- **published**: optional boolean; `false` hides the note
- **image**: optional path to an existing file under `public/` (e.g. `/covers/<slug>.png`)
- **readTime**: optional; calculated from the body if omitted
- **project**: optional project slug to link a related case study

## Supported Markdown

The site uses a small Markdown renderer supported by this template:

- `##` and `###` headings
- Paragraphs, bullet lists and numbered lists
- Tables and blockquotes
- Fenced code blocks and inline code
- **Bold**, *italic* and safe links (`https://`, `mailto:`, `/internal-path` or `#anchor`)
- Images and raw HTML are not rendered

```python
def example(value: int) -> int:
    return value * 2
```

## Writing Checklist

- Title and description state what the note actually shows
- Numbers and results are measured, with limits noted
- Links point to real sources
- `published` is set to `true` when ready
