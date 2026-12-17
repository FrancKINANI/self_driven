import type { Metadata } from 'next';
import { getAllBlogPosts } from '@/lib/content-loader';
import BlogList from './BlogList';

export const metadata: Metadata = {
  title: 'Notes',
  description:
    'Notes from the build: measured results, failed experiments, edge AI, local RAG, sourced knowledge systems, agent safety, and robotics.',
};

export default async function BlogPage() {
  const articles = await getAllBlogPosts();
  const categories = ['All', ...Array.from(new Set(articles.map((article) => article.category)))];

  return <BlogList articles={articles} categories={categories} />;
}
