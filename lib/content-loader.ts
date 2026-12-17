import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { BlogPost, Project, ProjectFocus, ProjectStatus } from './types';

const PROJECT_STATUSES: ProjectStatus[] = ['planned', 'building', 'prototype', 'completed', 'study'];
const PROJECT_FOCUSES: ProjectFocus[] = ['models', 'systems', 'deployment'];
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// Get the content directory path
const getContentDir = () => {
  return path.join(process.cwd(), 'content');
};

// ── Content validation ─────────────────────────────────────────────────
// Published content is a build-time contract: a malformed project or note
// fails the build with the file name and the exact fields to fix.

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => isNonEmptyString(item));
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) return false;
  return !Number.isNaN(new Date(`${value}T00:00:00Z`).getTime());
}

function isValidHttpUrl(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/** Check an asset reference like "/covers/foo.png" exists under public/. */
function publicAssetExists(value: unknown): boolean {
  if (!isNonEmptyString(value) || !value.startsWith('/')) return false;
  const publicDir = path.resolve(process.cwd(), 'public');
  const target = path.resolve(publicDir, `.${value}`);
  return target.startsWith(`${publicDir}${path.sep}`) && fs.existsSync(target);
}

function validateStringList(data: Record<string, unknown>, key: string, errors: string[]) {
  if (data[key] !== undefined && !isStringArray(data[key])) {
    errors.push(`"${key}" must be a list of non-empty strings`);
  }
}

function validateProject(id: string, data: Record<string, unknown>): string[] {
  const errors: string[] = [];

  for (const key of ['title', 'description', 'category', 'impact']) {
    if (!isNonEmptyString(data[key])) errors.push(`"${key}" is required and must be a non-empty string`);
  }
  if (!isValidDate(data.date)) errors.push(`"date" must be a valid YYYY-MM-DD date`);
  if (!PROJECT_STATUSES.includes(data.status as ProjectStatus)) {
    errors.push(`"status" must be one of: ${PROJECT_STATUSES.join(', ')}`);
  }
  if (!isStringArray(data.tags) || data.tags.length === 0) {
    errors.push(`"tags" is required and must be a non-empty list of strings`);
  }
  if (!isStringArray(data.tech) || data.tech.length === 0) {
    errors.push(`"tech" is required and must be a non-empty list of strings`);
  }
  if (data.focus !== undefined && !PROJECT_FOCUSES.includes(data.focus as ProjectFocus)) {
    errors.push(`"focus" must be one of: ${PROJECT_FOCUSES.join(', ')}`);
  }
  for (const key of ['featured', 'published', 'signature', 'repoPrivate']) {
    if (data[key] !== undefined && typeof data[key] !== 'boolean') errors.push(`"${key}" must be a boolean`);
  }

  const declaredSlug = data.slug ?? data.id;
  if (declaredSlug !== undefined && declaredSlug !== id) {
    errors.push(`"slug"/"id" ("${String(declaredSlug)}") must match the filename ("${id}")`);
  }

  if (data.image !== undefined && !publicAssetExists(data.image)) {
    errors.push(`"image" must reference an existing file under public/ (got "${String(data.image)}")`);
  }
  if (data.diagram !== undefined && !publicAssetExists(data.diagram)) {
    errors.push(`"diagram" must reference an existing file under public/ (got "${String(data.diagram)}")`);
  }
  if (data.screenshots !== undefined) {
    if (!isStringArray(data.screenshots)) {
      errors.push(`"screenshots" must be a list of paths`);
    } else {
      for (const shot of data.screenshots) {
        if (!publicAssetExists(shot)) errors.push(`screenshot "${shot}" does not exist under public/`);
      }
    }
  }

  for (const key of ['github', 'live', 'demo']) {
    if (data[key] !== undefined && !isValidHttpUrl(data[key])) {
      errors.push(`"${key}" must be an http(s) URL`);
    }
  }

  for (const key of ['constraints', 'features', 'evaluation', 'failureModes', 'limitations', 'challenges', 'learnings']) {
    validateStringList(data, key, errors);
  }

  if (data.decisions !== undefined) {
    if (!Array.isArray(data.decisions)) {
      errors.push(`"decisions" must be a list`);
    } else {
      data.decisions.forEach((item, index) => {
        const decision = item as Record<string, unknown>;
        if (
          typeof decision !== 'object' ||
          decision === null ||
          !isNonEmptyString(decision.decision) ||
          !isNonEmptyString(decision.why) ||
          !isNonEmptyString(decision.tradeOff)
        ) {
          errors.push(`"decisions[${index}]" must have decision, why and tradeOff strings`);
        }
      });
    }
  }

  if (data.blog !== undefined) {
    if (!isNonEmptyString(data.blog) || !fs.existsSync(path.join(getContentDir(), 'blog', `${data.blog}.md`))) {
      errors.push(`"blog" must reference an existing note slug in content/blog/ (got "${String(data.blog)}")`);
    }
  }

  return errors;
}

function validateBlogPost(id: string, data: Record<string, unknown>, content: string): string[] {
  const errors: string[] = [];

  for (const key of ['title', 'category']) {
    if (!isNonEmptyString(data[key])) errors.push(`"${key}" is required and must be a non-empty string`);
  }
  if (!isValidDate(data.date)) errors.push(`"date" must be a valid YYYY-MM-DD date`);
  if (!isNonEmptyString(data.description) && !isNonEmptyString(data.excerpt)) {
    errors.push(`"description" or "excerpt" is required`);
  }
  if (content.trim().length === 0) errors.push(`the note body is empty`);
  if (!isStringArray(data.tags)) errors.push(`"tags" must be a list of strings`);
  for (const key of ['featured', 'published']) {
    if (data[key] !== undefined && typeof data[key] !== 'boolean') errors.push(`"${key}" must be a boolean`);
  }
  if (data.image !== undefined && !publicAssetExists(data.image)) {
    errors.push(`"image" must reference an existing file under public/ (got "${String(data.image)}")`);
  }
  if (data.project !== undefined) {
    if (!isNonEmptyString(data.project) || !fs.existsSync(path.join(getContentDir(), 'projects', `${data.project}.json`))) {
      errors.push(`"project" must reference an existing project slug in content/projects/ (got "${String(data.project)}")`);
    }
  }

  return errors;
}

function failOnErrors(errors: string[]): void {
  if (errors.length === 0) return;
  throw new Error(`Invalid content — fix these files before building:\n- ${errors.join('\n- ')}`);
}

// Load all blog posts from markdown files
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const blogDir = path.join(getContentDir(), 'blog');

  if (!fs.existsSync(blogDir)) {
    return [];
  }

  const files = fs.readdirSync(blogDir);
  const posts: BlogPost[] = [];
  const errors: string[] = [];

  for (const file of files) {
    // Skip template files (underscore prefix)
    if (file.startsWith('_')) continue;

    if (file.endsWith('.md')) {
      try {
        const filePath = path.join(blogDir, file);
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const { data, content } = matter(fileContent);
        const slug = file.replace(/\.md$/, '');

        // Only published posts appear in lists and must be valid
        if (data.published === false) continue;

        const fieldErrors = validateBlogPost(slug, data, content);
        if (fieldErrors.length > 0) {
          errors.push(...fieldErrors.map((message) => `content/blog/${file}: ${message}`));
          continue;
        }

        const post: BlogPost = {
          id: slug,
          slug: slug,
          title: data.title || 'Untitled',
          description: data.description || data.excerpt || content.substring(0, 200) + '...',
          content: content,
          excerpt: data.excerpt || content.substring(0, 200) + '...',
          date: data.date || new Date().toISOString(),
          tags: Array.isArray(data.tags) ? data.tags : [],
          category: data.category || 'General',
          featured: data.featured || false,
          published: data.published !== false,
          readTime: data.readTime || calculateReadTime(content),
          image: data.image || generateDefaultImage(),
          project: data.project || undefined,
          seo: data.seo || {}
        };

        posts.push(post);
      } catch (error) {
        errors.push(`content/blog/${file}: could not parse front matter (${(error as Error).message})`);
      }
    }
  }

  failOnErrors(errors);

  // Sort by date (newest first)
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Load a single blog post by slug
export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const blogDir = path.join(getContentDir(), 'blog');
  const filePath = path.join(blogDir, `${slug}.md`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);

    // Unpublished posts are not accessible
    if (data.published === false) return null;

    failOnErrors(validateBlogPost(slug, data, content).map((message) => `content/blog/${slug}.md: ${message}`));

    const post: BlogPost = {
      id: slug,
      slug: slug,
      title: data.title || 'Untitled',
      description: data.description || data.excerpt || content.substring(0, 200) + '...',
      content: content,
      excerpt: data.excerpt || content.substring(0, 200) + '...',
      date: data.date || new Date().toISOString(),
      tags: Array.isArray(data.tags) ? data.tags : [],
      category: data.category || 'General',
      featured: data.featured || false,
      published: data.published !== false,
      readTime: data.readTime || calculateReadTime(content),
      image: data.image || generateDefaultImage(),
      project: data.project || undefined,
      seo: data.seo || {}
    };

    return post;
  } catch (error) {
    // Validation errors are already formatted for the build log; rethrow them.
    if ((error as Error).message?.startsWith('Invalid content')) throw error;
    throw new Error(`content/blog/${slug}.md: could not parse front matter (${(error as Error).message})`);
  }
}

// Load all projects from JSON files
export async function getAllProjects(): Promise<Project[]> {
  const projectsDir = path.join(getContentDir(), 'projects');

  if (!fs.existsSync(projectsDir)) {
    return [];
  }

  const files = fs.readdirSync(projectsDir);
  const projects: Project[] = [];
  const errors: string[] = [];

  for (const file of files) {
    // Skip template files (underscore prefix)
    if (file.startsWith('_')) continue;

    if (file.endsWith('.json')) {
      const filePath = path.join(projectsDir, file);
      let data: Record<string, unknown>;
      try {
        data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      } catch (error) {
        errors.push(`content/projects/${file}: invalid JSON (${(error as Error).message})`);
        continue;
      }

      // Unpublished projects stay hidden and are not validated.
      if (data.published === false) continue;

      const slug = file.replace(/\.json$/, '');
      const fieldErrors = validateProject(slug, data);
      if (fieldErrors.length > 0) {
        errors.push(...fieldErrors.map((message) => `content/projects/${file}: ${message}`));
        continue;
      }

      const project: Project = {
        ...(data as unknown as Project),
        id: (data.id as string) || slug,
        slug: (data.slug as string) || slug,
        published: data.published !== false
      };

      projects.push(project);
    }
  }

  failOnErrors(errors);

  // Sort by date (newest first)
  return projects.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Load a single project by slug
export async function getProject(slug: string): Promise<Project | null> {
  const projectsDir = path.join(getContentDir(), 'projects');
  const filePath = path.join(projectsDir, `${slug}.json`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (error) {
    throw new Error(`content/projects/${slug}.json: invalid JSON (${(error as Error).message})`);
  }

  // Unpublished projects are not accessible
  if (data.published === false) return null;

  failOnErrors(validateProject(slug, data).map((message) => `content/projects/${slug}.json: ${message}`));

  return {
    ...(data as unknown as Project),
    id: (data.id as string) || slug,
    slug: (data.slug as string) || slug,
    published: data.published !== false
  };
}

// Helper function to calculate read time
function calculateReadTime(content: string): string {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

// Local fallback cover for items without an image (kept local — no external image service)
function generateDefaultImage(): string {
  return '/covers/hello-world.png';
}
