import Link from 'next/link';
import { getAllBlogPosts } from '@/lib/content-loader';
import { shortenText } from '@/lib/projects';
import Icon from '@/components/ui/Icon';

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default async function BlogPreview() {
  const posts = await getAllBlogPosts();
  const recent = posts.slice(0, 3);

  return (
    <section className="section">
      <div className="site-container">
        <div className="section-head">
          <div className="section-head-copy">
            <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
              Recent notes
            </p>
            <h2 className="section-title">Written after the build.</h2>
            <p className="lede" style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>
              Field notes on what was measured, what failed, and what the protocol does not prove.
            </p>
          </div>
          <Link href="/blog" className="text-link">
            All notes
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>

        {recent.length > 0 ? (
          <div className="note-grid">
            {recent.map((post) => {
              const slug = post.slug || post.id;
              return (
                <article key={post.id} className="note-card">
                  <div className="feature-meta">
                    <span className="meta">{post.category}</span>
                    <span className="meta">
                      <span className="meta-sep">·</span>
                      {formatDate(post.date)}
                    </span>
                  </div>
                  <h3 className="note-card-title">
                    <Link href={`/blog/${slug}`}>{post.title}</Link>
                  </h3>
                  <p className="note-card-excerpt">
                    {shortenText(post.description || post.excerpt || '', 150)}
                  </p>
                  <div className="feature-links">
                    <Link href={`/blog/${slug}`} className="text-link">
                      Read note
                      <Icon name="arrow-right" size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="empty-state">No notes published yet.</p>
        )}
      </div>
    </section>
  );
}
