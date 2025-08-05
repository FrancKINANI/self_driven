'use client';

import Link from 'next/link';
import { useState } from 'react';
import { BlogPost } from '@/lib/types';

interface BlogListProps {
  articles: BlogPost[];
  categories: string[];
}

export default function BlogList({ articles, categories }: BlogListProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArticles = activeCategory === "All" 
    ? articles 
    : articles.filter(article => article.category === activeCategory);

  return (
    <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Blog</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Thoughts on technology, learning, and building things that matter.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <article key={article.id} className="bg-gray-800/80 rounded-2xl overflow-hidden shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1">
              <div className="h-48 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 mb-3 text-sm text-gray-400">
                  <span className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded">
                    {article.category}
                  </span>
                  <span>{new Date(article.date).toLocaleDateString()}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white hover:text-orange-300 transition-colors">
                  <Link href={`/blog/${article.id}`} className="cursor-pointer">
                    {article.title}
                  </Link>
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">{article.excerpt}</p>
                <Link 
                  href={`/blog/${article.id}`} 
                  className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors cursor-pointer"
                >
                  Read More
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No articles found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
