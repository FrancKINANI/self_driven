import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { BlogPost, Project, Experience, ContentMetadata, FilterOptions, SortOptions, SearchResult } from './types';

// Content validation schemas
const validateBlogPost = (data: any): data is BlogPost => {
  return (
    typeof data.title === 'string' &&
    typeof data.description === 'string' &&
    typeof data.date === 'string' &&
    Array.isArray(data.tags) &&
    typeof data.category === 'string'
  );
};

const validateProject = (data: any): data is Project => {
  return (
    typeof data.title === 'string' &&
    typeof data.description === 'string' &&
    typeof data.date === 'string' &&
    Array.isArray(data.tech) &&
    typeof data.impact === 'string' &&
    ['completed', 'in-progress', 'planned'].includes(data.status)
  );
};

export class ContentManager {
  private static instance: ContentManager;
  private contentCache: Map<string, any> = new Map();
  private lastCacheUpdate: number = 0;
  private readonly CACHE_TTL = 5 * 60 * 1000; // 5 minutes

  private readonly CONTENT_DIR = path.join(process.cwd(), 'content');
  private readonly BLOG_DIR = path.join(this.CONTENT_DIR, 'blog');
  private readonly PROJECTS_DIR = path.join(this.CONTENT_DIR, 'projects');
  private readonly EXPERIENCES_DIR = path.join(this.CONTENT_DIR, 'experiences');

  private constructor() {
    this.ensureDirectories();
  }

  public static getInstance(): ContentManager {
    if (!ContentManager.instance) {
      ContentManager.instance = new ContentManager();
    }
    return ContentManager.instance;
  }

  private ensureDirectories(): void {
    const dirs = [this.CONTENT_DIR, this.BLOG_DIR, this.PROJECTS_DIR, this.EXPERIENCES_DIR];
    dirs.forEach(dir => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    });
  }

  private isCacheValid(): boolean {
    return Date.now() - this.lastCacheUpdate < this.CACHE_TTL;
  }

  private updateCache(key: string, data: any): void {
    this.contentCache.set(key, data);
    this.lastCacheUpdate = Date.now();
  }

  private sanitizeInput(input: string): string {
    return input.replace(/[<>]/g, '').trim();
  }

  // Blog Posts
  public async getAllBlogPosts(options?: FilterOptions & SortOptions): Promise<BlogPost[]> {
    const cacheKey = `blogs_${JSON.stringify(options)}`;
    
    if (this.isCacheValid() && this.contentCache.has(cacheKey)) {
      return this.contentCache.get(cacheKey);
    }

    try {
      if (!fs.existsSync(this.BLOG_DIR)) {
        return [];
      }

      const files = fs.readdirSync(this.BLOG_DIR);
      let posts: BlogPost[] = [];

      for (const file of files) {
        if (file.endsWith('.md') || file.endsWith('.json')) {
          try {
            const post = await this.loadBlogPost(file);
            if (post && this.matchesFilter(post, options)) {
              posts.push(post);
            }
          } catch (error) {
            console.error(`Error loading blog post ${file}:`, error);
          }
        }
      }

      // Apply sorting
      posts = this.sortContent(posts, options);

      this.updateCache(cacheKey, posts);
      return posts;
    } catch (error) {
      console.error('Error loading blog posts:', error);
      return [];
    }
  }

  private async loadBlogPost(filename: string): Promise<BlogPost | null> {
    const filePath = path.join(this.BLOG_DIR, filename);
    const fileContent = fs.readFileSync(filePath, 'utf-8');

    if (filename.endsWith('.md')) {
      const { data, content } = matter(fileContent);
      const slug = filename.replace(/\.md$/, '');
      
      const post: BlogPost = {
        id: slug,
        slug,
        title: this.sanitizeInput(data.title || ''),
        description: this.sanitizeInput(data.description || ''),
        content: content,
        excerpt: data.excerpt || content.substring(0, 200) + '...',
        date: data.date || new Date().toISOString(),
        tags: Array.isArray(data.tags) ? data.tags : [],
        category: data.category || 'General',
        featured: data.featured || false,
        published: data.published !== false,
        readTime: data.readTime || this.calculateReadTime(content),
        image: data.image || '',
        seo: data.seo || {}
      };

      return validateBlogPost(post) ? post : null;
    } else if (filename.endsWith('.json')) {
      const data = JSON.parse(fileContent);
      return validateBlogPost(data) ? data : null;
    }

    return null;
  }

  public async getBlogPost(slug: string): Promise<BlogPost | null> {
    const posts = await this.getAllBlogPosts();
    return posts.find(post => post.slug === slug) || null;
  }

  // Projects
  public async getAllProjects(options?: FilterOptions & SortOptions): Promise<Project[]> {
    const cacheKey = `projects_${JSON.stringify(options)}`;
    
    if (this.isCacheValid() && this.contentCache.has(cacheKey)) {
      return this.contentCache.get(cacheKey);
    }

    try {
      if (!fs.existsSync(this.PROJECTS_DIR)) {
        return [];
      }

      const files = fs.readdirSync(this.PROJECTS_DIR);
      let projects: Project[] = [];

      for (const file of files) {
        if (file.endsWith('.json')) {
          try {
            const project = await this.loadProject(file);
            if (project && this.matchesFilter(project, options)) {
              projects.push(project);
            }
          } catch (error) {
            console.error(`Error loading project ${file}:`, error);
          }
        }
      }

      projects = this.sortContent(projects, options);

      this.updateCache(cacheKey, projects);
      return projects;
    } catch (error) {
      console.error('Error loading projects:', error);
      return [];
    }
  }

  private async loadProject(filename: string): Promise<Project | null> {
    const filePath = path.join(this.PROJECTS_DIR, filename);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(fileContent);
    
    const project: Project = {
      id: filename.replace(/\.json$/, ''),
      slug: data.slug || filename.replace(/\.json$/, ''),
      title: this.sanitizeInput(data.title || ''),
      description: this.sanitizeInput(data.description || ''),
      date: data.date || new Date().toISOString(),
      tags: Array.isArray(data.tags) ? data.tags : [],
      tech: Array.isArray(data.tech) ? data.tech : [],
      github: data.github || '',
      live: data.live || '',
      demo: data.demo || '',
      impact: this.sanitizeInput(data.impact || ''),
      status: data.status || 'completed',
      category: data.category || 'General',
      featured: data.featured || false,
      published: data.published !== false,
      image: data.image || '',
      screenshots: Array.isArray(data.screenshots) ? data.screenshots : [],
      features: Array.isArray(data.features) ? data.features : [],
      challenges: Array.isArray(data.challenges) ? data.challenges : [],
      learnings: Array.isArray(data.learnings) ? data.learnings : []
    };

    return validateProject(project) ? project : null;
  }

  public async getProject(slug: string): Promise<Project | null> {
    const projects = await this.getAllProjects();
    return projects.find(project => project.slug === slug) || null;
  }

  // Search functionality
  public async searchContent(query: string): Promise<SearchResult[]> {
    const sanitizedQuery = this.sanitizeInput(query.toLowerCase());
    const results: SearchResult[] = [];

    const [blogs, projects] = await Promise.all([
      this.getAllBlogPosts(),
      this.getAllProjects()
    ]);

    // Search blogs
    blogs.forEach(blog => {
      const score = this.calculateSearchScore(sanitizedQuery, blog);
      if (score > 0) {
        results.push({ type: 'blog', item: blog, score });
      }
    });

    // Search projects
    projects.forEach(project => {
      const score = this.calculateSearchScore(sanitizedQuery, project);
      if (score > 0) {
        results.push({ type: 'project', item: project, score });
      }
    });

    return results.sort((a, b) => b.score - a.score);
  }

  private calculateSearchScore(query: string, item: BlogPost | Project): number {
    let score = 0;
    const title = item.title.toLowerCase();
    const description = item.description.toLowerCase();
    const tags = item.tags.join(' ').toLowerCase();

    // Title matches get highest score
    if (title.includes(query)) score += 10;
    
    // Description matches
    if (description.includes(query)) score += 5;
    
    // Tag matches
    if (tags.includes(query)) score += 3;

    // Content matches (for blog posts)
    if ('content' in item && item.content.toLowerCase().includes(query)) {
      score += 2;
    }

    // Tech stack matches (for projects)
    if ('tech' in item && item.tech.some(tech => tech.toLowerCase().includes(query))) {
      score += 4;
    }

    return score;
  }

  private matchesFilter(item: any, options?: FilterOptions): boolean {
    if (!options) return true;

    if (options.category && item.category !== options.category) return false;
    if (options.featured !== undefined && item.featured !== options.featured) return false;
    if (options.published !== undefined && item.published !== options.published) return false;
    
    if (options.tags && options.tags.length > 0) {
      const hasMatchingTag = options.tags.some(tag => item.tags.includes(tag));
      if (!hasMatchingTag) return false;
    }

    if (options.dateRange) {
      const itemDate = new Date(item.date);
      const startDate = new Date(options.dateRange.start);
      const endDate = new Date(options.dateRange.end);
      if (itemDate < startDate || itemDate > endDate) return false;
    }

    return true;
  }

  private sortContent<T extends { date: string; title: string }>(
    items: T[], 
    options?: SortOptions
  ): T[] {
    if (!options?.field) {
      return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    return items.sort((a, b) => {
      let comparison = 0;
      
      switch (options.field) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        default:
          comparison = 0;
      }

      return options.order === 'desc' ? -comparison : comparison;
    });
  }

  private calculateReadTime(content: string): string {
    const wordsPerMinute = 200;
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
  }

  // Metadata
  public async getContentMetadata(): Promise<ContentMetadata> {
    const [blogs, projects] = await Promise.all([
      this.getAllBlogPosts(),
      this.getAllProjects()
    ]);

    const allTags = new Set<string>();
    const allCategories = new Set<string>();

    [...blogs, ...projects].forEach(item => {
      item.tags.forEach(tag => allTags.add(tag));
      if ('category' in item) allCategories.add(item.category);
    });

    return {
      totalPosts: blogs.length,
      totalProjects: projects.length,
      lastUpdated: new Date().toISOString(),
      categories: Array.from(allCategories),
      tags: Array.from(allTags)
    };
  }

  // Cache management
  public clearCache(): void {
    this.contentCache.clear();
    this.lastCacheUpdate = 0;
  }
}

export const contentManager = ContentManager.getInstance();
