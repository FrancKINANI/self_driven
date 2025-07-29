import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  content: string;
};

const BLOG_DIR = path.join(process.cwd(), 'app/content/blog');

export function getAllBlogPosts(): BlogPost[] {
  const files = fs.readdirSync(BLOG_DIR);
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const filePath = path.join(BLOG_DIR, file);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const { data, content } = matter(fileContent);
      return {
        slug: file.replace(/\.md$/, ''),
        title: data.title || '',
        date: data.date || '',
        tags: data.tags || [],
        content,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}
