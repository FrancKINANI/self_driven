import { getAllBlogPosts } from '@/lib/content-loader';
import BlogList from './BlogList';

export default async function BlogPage() {
  // Load all blog posts from markdown files
  const articles = await getAllBlogPosts();
  
  // Get unique categories from the articles
  const categories = ["All", ...Array.from(new Set(articles.map(article => article.category)))];

  return <BlogList articles={articles} categories={categories} />;
}
