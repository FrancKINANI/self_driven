'use client';

import { useState } from 'react';
import { BlogPost } from '@/lib/types';
import ContentCard from '@/components/ui/ContentCard';
import Reveal from '@/components/ui/Reveal';
import { assetSrc } from '@/lib/base-path';

interface BlogListProps {
  articles: BlogPost[];
  categories: string[];
}

export default function BlogList({ articles, categories }: BlogListProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredArticles =
    activeCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === activeCategory);

  return (
    <div className="min-h-screen px-6 pb-16 pt-28">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <p className="fade-in-up mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
            field notes
          </p>
          <h1 className="fade-in-up text-4xl md:text-6xl font-extrabold tracking-tight mb-6" style={{ animationDelay: '80ms' }}>
            Thoughts on tech,
            <span className="text-gradient block">written from the build.</span>
          </h1>
          <a
            href={assetSrc('/rss.xml')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-maple text-[11px] uppercase tracking-widest text-gray-500 transition-colors hover:text-orange-400"
          >
            <i className="ri-rss-line text-orange-400/80"></i>
            subscribe via rss
          </a>
        </div>

        {/* Category Filter */}
        <div className="fade-in-up mb-12 flex flex-wrap justify-center gap-3" style={{ animationDelay: '160ms' }}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === category
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                  : 'border border-white/10 bg-white/[0.03] text-gray-300 hover:border-orange-400/40 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article, index) => (
            <Reveal key={article.id} delay={(index % 3) * 90}>
              <ContentCard content={article} type="blog" />
            </Reveal>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No articles in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
