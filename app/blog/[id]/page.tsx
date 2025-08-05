import BlogPost from './BlogPost';

export async function generateStaticParams() {
  // For static export, we'll define the known blog post IDs
  return [
    { id: 'the-art-of-learning-complex-systems-alone' },
    { id: 'building-my-first-neural-network-trading-bot' },
    { id: 'hello-world' },
    { id: 'my-journey-into-robotics' },
  ];
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  return <BlogPost postId={params.id} />;
}