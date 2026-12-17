import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBlogPost, getProject } from '@/lib/content-loader';
import { renderMarkdown } from '@/lib/markdown';
import { blogPostingJsonLd, serializeJsonLd } from '@/lib/structured-data';
import { getProjectStatus } from '@/lib/projects';
import StatusBadge from '@/components/ui/StatusBadge';
import Icon from '@/components/ui/Icon';
import type { BlogPost as BlogPostType } from '@/lib/types';

interface BlogPostProps {
  postId: string;
}

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function JsonLd({ post }: { post: BlogPostType }) {
  const jsonLd = blogPostingJsonLd(post);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
    />
  );
}

export default async function BlogPost({ postId }: BlogPostProps) {
  const post = await getBlogPost(postId);

  if (!post) {
    notFound();
  }

  const { headings, nodes } = renderMarkdown(post.content);
  const linkedProject = post.project ? await getProject(post.project) : null;

  return (
    <>
      <JsonLd post={post} />
      <main id="main" className="page-shell">
        <div className="site-container">
          <Link href="/blog" className="back-link" style={{ marginBottom: '1.75rem' }}>
            <Icon name="arrow-left" size={14} />
            Notes
          </Link>

          <div className="note-layout">
            <article>
              <header className="note-header">
                <div className="feature-meta">
                  <span className="meta">{post.category}</span>
                  <span className="meta">
                    <span className="meta-sep">·</span>
                    {formatDate(post.date)}
                  </span>
                  {post.readTime && (
                    <span className="meta">
                      <span className="meta-sep">·</span>
                      {post.readTime}
                    </span>
                  )}
                </div>
                <h1 className="note-title">{post.title}</h1>
                <p className="note-lede">{post.description}</p>
              </header>

              {linkedProject && (
                <Link
                  href={`/projects/${linkedProject.slug || linkedProject.id}`}
                  className="callout"
                  style={{ marginTop: 0, marginBottom: '2rem' }}
                >
                  <div>
                    <div className="feature-meta" style={{ marginBottom: '0.35rem' }}>
                      <span className="eyebrow" style={{ fontSize: '0.64rem' }}>
                        Related project
                      </span>
                      <StatusBadge project={linkedProject} />
                    </div>
                    <p className="callout-title">{linkedProject.title}</p>
                    <p className="muted" style={{ fontSize: '0.85rem', marginTop: '0.15rem' }}>
                      {getProjectStatus(linkedProject).description}
                    </p>
                  </div>
                  <span className="callout-link">Open case study →</span>
                </Link>
              )}

              <div className="prose">{nodes}</div>

              <footer className="note-footer">
                {post.tags.length > 0 && (
                  <div className="tag-list" style={{ marginBottom: '1.1rem' }}>
                    {post.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <div className="hero-links">
                  <Link href="/blog" className="text-link">
                    <Icon name="arrow-left" size={14} />
                    All notes
                  </Link>
                  <Link href="/projects" className="text-link">
                    Projects
                    <Icon name="arrow-right" size={14} />
                  </Link>
                </div>
              </footer>
            </article>

            {headings.length > 0 && (
              <aside className="note-aside">
                <nav aria-label="Table of contents">
                  <p className="toc-title">On this page</p>
                  <ul className="toc-list">
                    {headings.map((heading) => (
                      <li key={heading.id} className={heading.level === 3 ? 'toc-sub' : undefined}>
                        <a href={`#${heading.id}`}>{heading.text}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
