'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { BlogPost } from '@/lib/types';
import { shortenText } from '@/lib/projects';
import { assetSrc } from '@/lib/base-path';
import Icon from '@/components/ui/Icon';

interface BlogListProps {
  articles: BlogPost[];
  categories: string[];
}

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

export default function BlogList({ articles, categories }: BlogListProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredArticles = useMemo(
    () =>
      activeCategory === 'All'
        ? articles
        : articles.filter((article) => article.category === activeCategory),
    [articles, activeCategory]
  );

  return (
    <main id="main" className="page-shell">
      <div className="site-container">
        <header className="case-header" style={{ marginBottom: '2.25rem' }}>
          <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>
            Notes
          </p>
          <h1 className="page-title">Written from the build.</h1>
          <p className="lede" style={{ marginTop: '0.9rem' }}>
            Field notes, protocols and post-mortems from projects — including the results that did
            not hold and the limits of what was measured.
          </p>
          <div className="hero-links" style={{ marginTop: '1.1rem' }}>
            <a
              href={assetSrc('/rss.xml')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <Icon name="rss" size={14} />
              Subscribe via RSS
            </a>
            <Link href="/research" className="text-link">
              Research index
              <Icon name="arrow-right" size={14} />
            </Link>
          </div>
        </header>

        <div className="filter-row" role="group" aria-label="Filter notes by category" style={{ marginBottom: '1.25rem' }}>
          <span className="filter-label">Category</span>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-pill"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="explorer-count">
          <span aria-live="polite">
            Showing {filteredArticles.length} of {articles.length} notes
          </span>
        </div>

        {filteredArticles.length > 0 ? (
          <ul className="row-list">
            {filteredArticles.map((article) => {
              const slug = article.slug || article.id;
              return (
                <li key={article.id} className="row-item">
                  <div className="row-main">
                    <div className="row-meta" style={{ marginTop: 0, marginBottom: '0.35rem' }}>
                      <span className="meta">{article.category}</span>
                      <span className="meta">
                        <span className="meta-sep">·</span>
                        {formatDate(article.date)}
                      </span>
                      {article.readTime && (
                        <span className="meta">
                          <span className="meta-sep">·</span>
                          {article.readTime}
                        </span>
                      )}
                    </div>
                    <h2 className="row-title">
                      <Link href={`/blog/${slug}`}>{article.title}</Link>
                    </h2>
                    <p className="row-summary">
                      {shortenText(article.description || article.excerpt || '', 190)}
                    </p>
                  </div>
                  <div className="row-aside">
                    <Link href={`/blog/${slug}`} className="text-link">
                      Read note
                      <Icon name="arrow-right" size={14} />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="empty-state">No notes in this category yet.</p>
        )}
      </div>
    </main>
  );
}
