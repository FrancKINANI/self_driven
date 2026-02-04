# SelfDriven.ai Portfolio

A modern, dynamic portfolio website for an anonymous tech creator specializing in AI, robotics, and blockchain projects. Built with Next.js, TypeScript, and Tailwind CSS.

## 📌 Table of Contents

- [Overview](#-overview)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [Content Management](#-content-management)
- [Security & Performance](#-security--performance)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [License](#-license)

## 🚀 Features

### ✨ Dynamic Content Management
- **File-based content system** - Add new blogs (Markdown) and projects (JSON) by simply adding files
- **Automatic content loading** - No need to modify code for new content
- **Dynamic routing** - URLs are automatically generated from filenames
- **Content validation** - Built-in TypeScript schemas ensure data integrity
- **Featured content** - Mark projects and blogs as featured for homepage display
- **No static export required** - Content is loaded dynamically at runtime

### 🔒 Security & Performance
- **Rate limiting** - Protects against abuse and spam
- **Security headers** - XSS protection, CSRF prevention, content security policy
- **Input sanitization** - All user inputs are validated and sanitized
- **Bot detection** - Intelligent bot filtering with legitimate bot allowlisting

### 📱 Mobile-First Design
- **Responsive layout** - Optimized for all screen sizes
- **Touch-friendly** - Mobile gestures and interactions
- **Progressive Web App ready** - Can be installed on mobile devices

### 🎨 Modern UI/UX
- **Smooth animations** - Micro-interactions and page transitions
- **Search functionality** - Find content quickly (coming soon for static export)
- **Content filtering** - Filter projects by category, status, and tags
- **Loading states** - Elegant loading indicators and error handling

### ⚡ Performance Optimized
- **Dynamic content loading** - Fast server-side rendering with automatic caching
- **Image optimization** - WebP/AVIF support with responsive images
- **Code splitting** - Optimized bundle sizes
- **Caching strategies** - Smart caching for better performance

## ✨ Overview

This portfolio is built around a **file-based content system** that loads blog posts and project entries at runtime. You can publish new content by dropping files into `content/blog/` or `content/projects/` without touching application code. The site uses the Next.js App Router for routing and SSR, with Tailwind CSS for styling and a middleware layer to apply security headers and rate limiting.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: File-based system with Markdown (blogs) and JSON (projects)
- **Deployment**: Server-side rendering (Vercel, Netlify compatible)
- **Icons**: Heroicons and custom SVGs

## 📁 Project Structure

```
├── app/                    # Next.js app directory
│   ├── components/         # React components
│   ├── blog/              # Blog pages
│   ├── projects/          # Project pages
│   └── api/               # API routes (disabled in static export)
├── components/            # Reusable UI components
│   └── ui/               # Base UI components
├── content/              # Content management
│   ├── blog/            # Blog posts (Markdown files)
│   └── projects/        # Project data (JSON files)
├── lib/                 # Utilities and configurations
│   ├── types.ts         # TypeScript definitions
│   ├── content-manager.ts # Content management system
│   └── config.ts        # Site configuration
└── middleware.ts        # Security and performance middleware
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/FrancKINANI/self_driven.git
   cd self_driven
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
```

This creates an optimized production build that can be deployed to any hosting service that supports Node.js.

## 📝 Content Management System

The project uses a **dynamic file-based content system** that automatically loads content from the `content/` directory. Simply add files to the appropriate folders and they become immediately accessible via URLs.

### How It Works

- **Blog Posts**: Add `.md` files to `content/blog/` → Accessible at `/blog/filename`
- **Projects**: Add `.json` files to `content/projects/` → Accessible at `/projects/filename`
- **Dynamic Loading**: Content is loaded at runtime using the content loader functions
- **Automatic 404**: Non-existent content automatically shows the 404 page
- **No Code Changes**: Add content without touching any code

### Adding a New Project

Create a new JSON file in `content/projects/` (e.g., `my-awesome-project.json`):

```json
{
  "title": "Your Project Name",
  "description": "Brief description of your project",
  "date": "2024-01-01",
  "tags": ["AI", "Web3", "React"],
  "tech": ["Python", "TensorFlow", "React"],
  "github": "https://github.com/username/project",
  "live": "https://project-demo.com",
  "impact": "Key achievement or metric",
  "status": "completed",
  "category": "AI/ML",
  "featured": true,
  "published": true,
  "image": "https://example.com/image.jpg",
  "features": [
    "Feature 1",
    "Feature 2"
  ],
  "challenges": [
    "Challenge 1",
    "Challenge 2"
  ],
  "learnings": [
    "Learning 1",
    "Learning 2"
  ]
}
```

### Adding a New Blog Post

Create a new Markdown file in `content/blog/` (e.g., `my-new-post.md`):

```markdown
---
title: "Your Blog Post Title"
date: "2024-01-01"
tags: ["AI", "Learning"]
category: "Technical"
featured: false
published: true
description: "Brief description for SEO and previews"
image: "https://example.com/image.jpg"
readTime: "5 min read"
---

# Your Blog Post Title

Your blog post content here using **Markdown** formatting.

## Subheading

- Bullet points
- Are supported
- Along with other Markdown features

### Code Examples

```python
def hello_world():
    print("Hello, World!")
```

The content supports full Markdown syntax and will be automatically parsed and styled.
```

**The URL will be**: `/blog/my-new-post`

## 🎨 Customization

### Theme Configuration

Edit `lib/config.ts` to customize:
- Site metadata
- Color scheme
- Navigation items
- Social links
- Feature flags

### Styling

The project uses Tailwind CSS. Key customization points:
- `tailwind.config.js` - Theme configuration
- `app/globals.css` - Global styles
- Component-level styling with Tailwind classes

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
SITE_NAME=SelfDriven.ai
SITE_URL=https://your-domain.com
```

### Feature Flags

Toggle features in `lib/config.ts`:

```typescript
export const featureFlags = {
  enableSearch: true,
  enableDarkMode: true,
  enableAnimations: true,
  enablePWA: false,
  enableAnalytics: false,
  enableComments: false,
  enableNewsletter: false,
  enableContactForm: true,
  enableRSS: true,
  enableSitemap: true
};
```

## 🗂️ Content Management

Content lives in the `content/` directory:

- **Blog posts** → `content/blog/*.md`
- **Projects** → `content/projects/*.json`

Each file is validated against a TypeScript schema. If a file is invalid or `published: false`, it will not appear in listings. For full examples and best practices, read [CONTENT_GUIDE.md](CONTENT_GUIDE.md).

## 🔒 Security & Performance

- **Security headers & CSP** are set in `middleware.ts` for every request.
- **Rate limiting** helps protect API routes and pages.
- **Caching** is configured for static assets and disabled for API routes.
- **Image optimization** uses Next.js built-in support.

## 🚀 Deployment

For a full production guide (Vercel, Netlify, Railway, and self-hosted Node), see [PRODUCTION.md](PRODUCTION.md).

### Server-Side Rendering (Recommended)

The project uses dynamic content loading and can be deployed to:

- **Vercel**: Connect your GitHub repo for automatic deployments (recommended)
- **Netlify**: Connect via Git for automatic deployments
- **Railway**: Deploy with automatic builds
- **Any Node.js hosting**: Upload and run with `npm start`

### Vercel Deployment

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy automatically on every push

### Manual Deployment

```bash
npm run build
npm start
# Or deploy the built application to your hosting provider
```

## 🔒 Security Features

- **Rate Limiting**: Prevents abuse and spam
- **Input Sanitization**: All user inputs are validated
- **Security Headers**: XSS, CSRF, and clickjacking protection
- **Bot Detection**: Filters malicious bots while allowing legitimate crawlers
- **Content Security Policy**: Prevents code injection attacks

## 📊 Performance

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized for excellent user experience
- **Bundle Size**: Optimized with code splitting and tree shaking
- **Image Optimization**: WebP/AVIF with responsive sizing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🧰 Troubleshooting

Common issues:

- **Fonts failing during build**: ensure network access if using external resources, or rely on local font fallbacks defined in `app/globals.css`.
- **ESLint prompt during CI**: run `npm run lint` in a configured environment or set up ESLint manually if first run.
- **Content not showing**: confirm `published: true` and validate JSON/Markdown front matter.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

## 📞 Support

If you have any questions or need help with setup, please open an issue on GitHub.

---

**SelfDriven.ai** - Building the future, one project at a time. 🚀
