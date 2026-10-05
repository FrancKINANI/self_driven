import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogPost } from '@/lib/content-loader';
import { absoluteUrl } from '@/lib/site';
import type { BlogPost as BlogPostType } from '@/lib/types';
import SafeImage from '@/components/ui/SafeImage';

interface BlogPostProps {
  postId: string;
}

interface Heading {
  level: 2 | 3;
  text: string;
  id: string;
}

/** URL-safe anchor id, de-duplicated so repeated headings stay linkable. */
function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '') || 'section'
  );
}

/** Collect ## and ### headings from the markdown body, in document order. */
function extractHeadings(content: string): Heading[] {
  const seen = new Map<string, number>();
  const headings: Heading[] = [];

  for (const line of content.split('\n')) {
    const match = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line.trim());
    if (!match) continue;

    const text = match[2].trim();
    const base = slugify(text);
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);

    headings.push({
      level: match[1].length as 2 | 3,
      text,
      id: count === 0 ? base : `${base}-${count}`,
    });
  }

  return headings;
}

function BlogPostingJsonLd({ post }: { post: BlogPostType }) {
  const slug = post.slug || post.id;
  const url = absoluteUrl(`/blog/${slug}/`);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en',
    articleSection: post.category,
    keywords: (post.tags || []).join(', '),
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: {
      '@type': 'Person',
      name: 'Julius',
      url: 'https://franckinani.github.io/self_driven/',
    },
    publisher: { '@type': 'Person', name: 'Julius' },
    ...(post.image ? { image: absoluteUrl(post.image) } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function BlogPost({ postId }: BlogPostProps) {
  // Load the blog post from markdown file (server-side at build time)
  const post = await getBlogPost(postId);

  if (!post) {
    notFound();
  }

  const headings = extractHeadings(post.content);

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  // Headings are consumed in document order as the blocks render below, so the
  // anchor ids stay in sync with the extracted list.
  let headingIndex = 0;

  return (
    <>
      <BlogPostingJsonLd post={post} />
      <div className="min-h-screen px-6 pt-28 pb-16">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-8">
            <Link
              href="/blog"
              className="mb-6 inline-flex cursor-pointer items-center text-orange-400 transition-colors hover:text-orange-300"
            >
              <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Blog
            </Link>
          </div>

          <article>
            {post.image && (
              <div className="relative mb-8 h-64 overflow-hidden rounded-2xl md:h-80">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
            )}

            <header className="mb-8">
              <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400">
                <span className="rounded-full bg-orange-500/20 px-3 py-1 text-orange-400">
                  {post.category}
                </span>
                <span>{formatDate(post.date)}</span>
                <span>{post.readTime}</span>
              </div>

              <h1 className="mb-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                {post.title}
              </h1>
            </header>

            <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_200px] lg:items-start lg:gap-12">
              <div className="prose prose-invert prose-lg max-w-none">
                <div className="space-y-6 leading-relaxed text-gray-300">
                  {post.content.split('\n\n').map((paragraph, index) => {
                    const headingMatch = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(paragraph.trim());
                    if (headingMatch) {
                      const heading = headings[headingIndex++] ?? {
                        level: headingMatch[1].length as 2 | 3,
                        text: headingMatch[2].trim(),
                        id: slugify(headingMatch[2]),
                      };
                      const Tag = heading.level === 2 ? 'h2' : 'h3';
                      return (
                        <Tag
                          key={index}
                          id={heading.id}
                          className={`scroll-mt-28 font-bold text-orange-400 ${
                            heading.level === 2 ? 'mt-8 mb-4 text-2xl' : 'mt-6 mb-3 text-xl text-orange-300'
                          }`}
                        >
                          {heading.text}
                        </Tag>
                      );
                    }
                    if (paragraph.startsWith('- ')) {
                      const items = paragraph.split('\n').filter((item) => item.startsWith('- '));
                      return (
                        <ul key={index} className="ml-4 space-y-2">
                          {items.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start">
                              <svg
                                className="mr-3 mt-1 h-4 w-4 flex-shrink-0 text-orange-400"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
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
                        <div key={index} className="overflow-x-auto rounded-lg bg-gray-800 p-4">
                          <pre className="text-sm text-green-400">
                            <code>{codeContent}</code>
                          </pre>
                        </div>
                      );
                    }
                    return (
                      <p key={index} className="leading-relaxed text-gray-300">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              </div>

              {/* Sticky table of contents (desktop) */}
              {headings.length > 0 && (
                <aside className="mt-12 hidden lg:mt-0 lg:block lg:sticky lg:top-28">
                  <nav aria-label="Table of contents">
                    <p className="mb-4 font-maple text-[10px] uppercase tracking-widest text-gray-500">
                      {'//'} contents
                    </p>
                    <ul className="space-y-2.5 border-l border-white/10 pl-4">
                      {headings.map((heading) => (
                        <li key={heading.id} className={heading.level === 3 ? 'pl-3' : ''}>
                          <a
                            href={`#${heading.id}`}
                            className="font-maple text-xs leading-snug text-gray-400 transition-colors hover:text-orange-400"
                          >
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </aside>
              )}
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-8 border-t border-gray-800 pt-8">
                <h3 className="mb-4 text-lg font-semibold text-orange-400">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-sm text-orange-400"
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
    </>
  );
}
