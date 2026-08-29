use
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getBlogPost } from '@/lib/content-loader';
import { BlogPost as BlogPostType } from '@/lib/types';

interface BlogPostProps {
  postId: string;
}

export default async function BlogPost({ postId }: BlogPostProps) {
  // Load the blog post from markdown file
  const post = await getBlogPost(postId);

  if (!post) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  return (
    <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
      <div className="container mx-auto max-w-4xl">
        <div className="mb-8">
          <Link 
            href="/blog"
            className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors cursor-pointer mb-6"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>
        </div>

        <article>
          {post.image && (
            <div className="h-64 md:h-80 overflow-hidden rounded-2xl mb-8 relative">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
          )}

          <header className="mb-8">
            <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
              <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full">
                {post.category}
              </span>
              <span>{formatDate(post.date)}</span>
              <span>{post.readTime}</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight text-white">
              {post.title}
            </h1>
          </header>

          <div className="prose prose-invert prose-lg max-w-none">
            <div className="text-gray-300 leading-relaxed space-y-6">
              {post.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="text-2xl font-bold text-orange-400 mt-8 mb-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={index} className="text-xl font-semibold text-orange-300 mt-6 mb-3">
                      {paragraph.replace('### ', '')}
                    </h3>
                  );
                }
                if (paragraph.startsWith('- ')) {
                  const items = paragraph.split('\n').filter(item => item.startsWith('- '));
                  return (
                    <ul key={index} className="space-y-2 ml-4">
                      {items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <svg className="w-4 h-4 mr-3 text-orange-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                          {item.replace('- ', '')}
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (paragraph.includes('```')) {
                  const codeContent = paragraph.replace(/```\w*\n?/g, '').trim();
                  return (
                    <div key={index} className="bg-gray-800 rounded-lg p-4 overflow-x-auto">
                      <pre className="text-green-400 text-sm">
                        <code>{codeContent}</code>
                      </pre>
                    </div>
                  );
                }
                return (
                  <p key={index} className="text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-8 pt-8 border-t border-gray-800">
              <h3 className="text-lg font-semibold text-orange-400 mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-orange-500/10 text-orange-400 text-sm rounded-full border border-orange-500/20"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
