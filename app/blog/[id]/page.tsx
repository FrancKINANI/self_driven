import BlogPost from './BlogPost';
import fs from 'fs';
import path from 'path';

export async function generateStaticParams() {
  const blogDir = path.join(process.cwd(), 'content/blog');
  const files = fs.readdirSync(blogDir);

  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => ({
      id: file.replace(/\.md$/, ''),
    }));
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  return <BlogPost postId={params.id} />;
}