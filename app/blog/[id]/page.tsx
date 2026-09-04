import type { Metadata } from 'next';
import { getAllBlogPosts, getBlogPost } from '@/lib/content-loader';
import BlogPost from './BlogPost';

export async function generateStaticParams() {
  const articles = await getAllBlogPosts();
  return articles.map((article) => ({ id: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const post = await getBlogPost(id);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: { title: post.title, description: post.description, type: 'article' },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <BlogPost postId={id} />;
}
