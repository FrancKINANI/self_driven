# 📝 Content Management Guide

This guide explains how to add and manage content in your SelfDriven.ai portfolio using the dynamic file-based content system.

## 🎯 Quick Start

1. **Blog Posts**: Add `.md` files to `content/blog/`
2. **Projects**: Add `.json` files to `content/projects/`
3. **URLs**: Filenames become URLs (e.g., `my-post.md` → `/blog/my-post`)
4. **Live Updates**: Content is loaded dynamically - no code changes needed!
5. **Preview locally**: `npm run dev` → open [http://localhost:3000](http://localhost:3000)

## 📚 Blog Posts

### Creating a Blog Post

1. Create a new `.md` file in `content/blog/`
2. Add front matter (metadata) at the top
3. Write your content using Markdown
4. Save the file
5. Run `npm run dev` to preview locally
6. Commit and push to publish (if deploying via Git)

### Front Matter Fields

```yaml
---
title: "Your Post Title"           # Required: Main title
date: "2024-01-01"                # Required: Publication date (YYYY-MM-DD)
tags: ["AI", "Tutorial"]          # Optional: Array of tags
category: "Technical"             # Optional: Main category
featured: false                   # Optional: Show on homepage (default: false)
published: true                   # Optional: Publish status (default: true)
description: "SEO description"    # Optional: Meta description
image: "https://example.com/img"  # Optional: Header image URL
readTime: "5 min read"           # Optional: Auto-calculated if not provided
excerpt: "Short summary"         # Optional: Preview text
---
```

### Example Blog Post

```markdown
---
title: "Building My First AI Trading Bot"
date: "2024-01-15"
tags: ["AI", "Trading", "Python", "Machine Learning"]
category: "Technical"
featured: true
published: true
description: "Learn how I built an AI-powered trading bot using Python and machine learning"
---

# Building My First AI Trading Bot

In this post, I'll walk you through my journey of creating an AI trading bot...

## The Challenge

The cryptocurrency market never sleeps...

## My Solution

I decided to use reinforcement learning...

```python
import tensorflow as tf
import numpy as np

# Your code here
```

## Results

After 6 months of testing...
```

## 🚀 Projects

### Creating a Project

1. Create a new `.json` file in `content/projects/`
2. Use the template structure below
3. Fill in your project details
4. Save the file
5. Run `npm run dev` to preview locally
6. Commit and push to publish (if deploying via Git)

### Project JSON Structure

```json
{
  "title": "Project Name",
  "description": "Brief project description",
  "date": "2024-01-01",
  "tags": ["React", "AI", "Web3"],
  "tech": ["React", "Node.js", "MongoDB"],
  "github": "https://github.com/user/repo",
  "live": "https://demo.com",
  "demo": "https://demo.com",
  "impact": "Key achievement or metric",
  "status": "completed",
  "category": "Web Development",
  "featured": false,
  "published": true,
  "image": "https://example.com/image.jpg",
  "screenshots": [
    "/images/projects/project/screen1.png"
  ],
  "features": [
    "Feature 1 description",
    "Feature 2 description"
  ],
  "challenges": [
    "Challenge 1 and solution",
    "Challenge 2 and solution"
  ],
  "learnings": [
    "Key learning 1",
    "Key learning 2"
  ]
}
```

### Required vs Optional Fields

**Required Fields:**
- `title`: Project name
- `description`: Brief description
- `date`: Project date
- `category`: Project category

**Optional Fields:**
- `tags`: Array of tags
- `tech`: Technologies used
- `github`: GitHub repository URL
- `live`: Live demo URL
- `demo`: Demo URL (if different from live)
- `impact`: Key achievement
- `status`: "completed", "in-progress", "planned"
- `featured`: Boolean for homepage display
- `published`: Boolean for visibility
- `image`: Header image URL
- `screenshots`: Array of screenshot URLs
- `features`: Array of feature descriptions
- `challenges`: Array of challenges overcome
- `learnings`: Array of key learnings

## 🎨 Content Best Practices

### Blog Posts

1. **Engaging Titles**: Use action words and specific benefits
2. **Clear Structure**: Use headers to organize content
3. **Code Examples**: Include working code snippets
4. **Personal Touch**: Share your experiences and insights
5. **SEO Friendly**: Use relevant tags and descriptions

### Projects

1. **Compelling Descriptions**: Explain the problem you solved
2. **Technical Details**: List technologies and approaches
3. **Visual Elements**: Include screenshots and demos
4. **Impact Metrics**: Quantify your achievements
5. **Learning Outcomes**: Share what you gained

## 🔧 Advanced Features

### Dynamic URLs

- Blog: `content/blog/my-awesome-post.md` → `/blog/my-awesome-post`
- Project: `content/projects/cool-app.json` → `/projects/cool-app`

### Automatic 404 Handling

- Non-existent content automatically shows 404 page
- No broken links or server errors

### Content Validation

- TypeScript schemas ensure data integrity
- Invalid content is handled gracefully

### Images & Assets

- **External images**: use full URLs (`https://...`)
- **Local images**: place them in `public/images/` and reference as `/images/...`
- **Recommended sizes**: 1200–1920px wide for hero images

### SEO & Metadata Tips

- Keep titles descriptive and unique.
- Add a `description` for blog and project previews.
- Use relevant `tags` and `category` values for filtering.

### Featured Content

- Set `featured: true` to display on homepage
- Automatically sorted by date

## 🚨 Common Issues

### File Not Loading?

1. Check file extension (`.md` for blogs, `.json` for projects)
2. Verify JSON syntax is valid
3. Ensure `published: true` (or omit for default true)
4. Check filename doesn't contain special characters

### Broken Images?

1. Use full URLs for external images
2. Place local images in `public/images/`
3. Reference local images with `/images/path`

### Content Not Updating?

1. Check file was saved properly
2. Refresh the browser
3. Verify no syntax errors in front matter/JSON
4. Ensure `published: true` is present or omit it (default is true)

## 📁 File Organization

```
content/
├── blog/
│   ├── _template-blog-post.md     # Template file
│   ├── my-first-post.md           # Your blog posts
│   └── another-post.md
└── projects/
    ├── _template-project.json     # Template file
    ├── awesome-app.json           # Your projects
    └── cool-bot.json
```

## 🎯 Content Strategy

### Blog Content Ideas

- **Tutorials**: Step-by-step guides
- **Case Studies**: Project deep-dives
- **Insights**: Industry observations
- **Personal**: Learning journeys
- **Technical**: Problem-solving experiences

### Project Showcase Tips

- **Variety**: Show different types of projects
- **Progression**: Display skill development over time
- **Impact**: Highlight real-world applications
- **Technical Depth**: Explain complex solutions
- **Visual Appeal**: Use screenshots and demos

---

**Need help?** Check the template files in `content/blog/_template-blog-post.md` and `content/projects/_template-project.json` for complete examples!
