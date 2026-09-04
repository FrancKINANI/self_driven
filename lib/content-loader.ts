import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { BlogPost, Project } from './types';

// Get the content directory path
const getContentDir = () => {
  return path.join(process.cwd(), 'content');
};

// Load all blog posts from markdown files
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  const blogDir = path.join(getContentDir(), 'blog');
  
  if (!fs.existsSync(blogDir)) {
    return [];
  }

  const files = fs.readdirSync(blogDir);
  const posts: BlogPost[] = [];

  for (const file of files) {
    // Skip template files (underscore prefix)
    if (file.startsWith('_')) continue;

    if (file.endsWith('.md')) {
      try {
        const filePath = path.join(blogDir, file);
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const { data, content } = matter(fileContent);
        
        const slug = file.replace(/\.md$/, '');
        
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
          seo: data.seo || {}
        };

        // Only published posts appear in lists
        if (!post.published) continue;

        posts.push(post);
      } catch (error) {
        console.error(`Error loading blog post ${file}:`, error);
      }
    }
  }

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
      seo: data.seo || {}
    };

    // Unpublished posts are not accessible
    if (!post.published) return null;

    return post;
  } catch (error) {
    console.error(`Error loading blog post ${slug}:`, error);
    return null;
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

  for (const file of files) {
    // Skip template files (underscore prefix)
    if (file.startsWith('_')) continue;

    if (file.endsWith('.json')) {
      try {
        const filePath = path.join(projectsDir, file);
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const data = JSON.parse(fileContent);
        
        const slug = file.replace(/\.json$/, '');
        
        const project: Project = {
          ...data,
          id: data.id || slug,
          slug: data.slug || slug,
          published: data.published !== false
        };

        // Only published projects appear in lists
        if (!project.published) continue;

        projects.push(project);
      } catch (error) {
        console.error(`Error loading project ${file}:`, error);
      }
    }
  }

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

  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(fileContent);
    
    const project: Project = {
      ...data,
      id: data.id || slug,
      slug: data.slug || slug,
      published: data.published !== false
    };

    // Unpublished projects are not accessible
    if (!project.published) return null;

    return project;
  } catch (error) {
    console.error(`Error loading project ${slug}:`, error);
    return null;
  }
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
