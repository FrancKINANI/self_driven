import { getAllBlogPosts } from '@/lib/content-loader';
import BlogPost from './BlogPost';

export async function generateStaticParams() {
  const articles = await getAllBlogPosts();
  return articles.map((article) => ({ id: article.slug }));
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  return <BlogPost postId={params.id} />;
}