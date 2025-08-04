
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { BlogPost } from '@/lib/types';
import ContentCard from '@/components/ui/ContentCard';

export default function BlogPreview() {
  const [articles, setArticles] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLatestPosts = async () => {
      try {
        // For static export, we'll use fallback data
        const fallbackArticles: BlogPost[] = [
          {
            id: 'the-art-of-learning-complex-systems-alone',
            slug: 'the-art-of-learning-complex-systems-alone',
            title: 'The Art of Learning Complex Systems Alone',
            description: 'How I built my own curriculum to master AI, robotics, and blockchain without traditional education. A framework for ambitious autodidacts.',
            content: 'Learning complex technical subjects without formal education...',
            excerpt: 'How I built my own curriculum to master AI, robotics, and blockchain without traditional education. A framework for ambitious autodidacts.',
            date: '2024-01-15',
            tags: ['Learning', 'Self-Education', 'AI', 'Robotics'],
            category: 'Learning',
            featured: false,
            published: true,
            readTime: '8 min read',
            image: 'https://readdy.ai/api/search-image?query=Person%20studying%20complex%20diagrams%20and%20code%20on%20multiple%20monitors%20in%20a%20dark%20room%2C%20books%20about%20AI%20and%20robotics%20scattered%20around%2C%20self-learning%20environment%20with%20neural%20network%20visualizations%20and%20technical%20documentation&width=400&height=250&seq=learning-article&orientation=landscape'
          },
          {
            id: 'building-my-first-neural-network-trading-bot',
            slug: 'building-my-first-neural-network-trading-bot',
            title: 'Building My First Neural Network Trading Bot',
            description: 'From concept to deployment: the technical journey of creating an AI system that trades cryptocurrencies. Lessons learned and performance metrics.',
            content: 'Creating an AI system that trades real money is terrifying and exhilarating...',
            excerpt: 'From concept to deployment: the technical journey of creating an AI system that trades cryptocurrencies. Lessons learned and performance metrics.',
            date: '2024-01-10',
            tags: ['AI', 'Trading', 'Neural Networks', 'Cryptocurrency'],
            category: 'AI',
            featured: false,
            published: true,
            readTime: '12 min read',
            image: 'https://readdy.ai/api/search-image?query=Neural%20network%20architecture%20diagram%20overlaid%20on%20cryptocurrency%20price%20charts%2C%20code%20snippets%20showing%20trading%20algorithms%2C%20dark%20theme%20with%20orange%20highlights%20and%20financial%20data%20visualization&width=400&height=250&seq=trading-article&orientation=landscape'
          },
          {
            id: 'why-i-choose-to-stay-anonymous-in-tech',
            slug: 'why-i-choose-to-stay-anonymous-in-tech',
            title: 'Why I Choose to Stay Anonymous in Tech',
            description: 'The power of building a reputation through work, not personal branding. How anonymity enables focus on what truly matters: the code and impact.',
            content: 'In an industry obsessed with personal branding and thought leadership...',
            excerpt: 'The power of building a reputation through work, not personal branding. How anonymity enables focus on what truly matters: the code and impact.',
            date: '2024-01-05',
            tags: ['Philosophy', 'Tech Culture', 'Anonymity'],
            category: 'Philosophy',
            featured: false,
            published: true,
            readTime: '6 min read',
            image: 'https://readdy.ai/api/search-image?query=Anonymous%20figure%20silhouette%20working%20on%20computer%20with%20code%20and%20digital%20projects%2C%20mysterious%20tech%20workspace%20with%20glowing%20screens%2C%20privacy%20and%20focus%20concept%20in%20dark%20cyberpunk%20aesthetic&width=400&height=250&seq=anonymous-article&orientation=landscape'
          }
        ];

        setArticles(fallbackArticles);
      } catch (err) {
        setError('Failed to load blog posts');
        console.error('Error fetching blog posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestPosts();
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-6 bg-gray-900">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Latest Thoughts</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Reflections on learning, building, and navigating the tech world as an independent creator.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-800/80 rounded-2xl overflow-hidden shadow-2xl animate-pulse">
                <div className="h-48 bg-gray-700"></div>
                <div className="p-6">
                  <div className="flex gap-2 mb-3">
                    <div className="h-6 w-16 bg-gray-700 rounded"></div>
                    <div className="h-6 w-20 bg-gray-700 rounded"></div>
                  </div>
                  <div className="h-6 bg-gray-700 rounded mb-3"></div>
                  <div className="h-4 bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-700 rounded mb-4"></div>
                  <div className="h-4 w-24 bg-gray-700 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 px-6 bg-gray-900">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Latest Thoughts</h2>
          <p className="text-red-400 mb-8">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-black rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-6 bg-gray-900">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Latest Thoughts</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Reflections on learning, building, and navigating the tech world as an independent creator.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ContentCard
              key={article.id}
              content={article}
              type="blog"
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-black font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            View All Articles
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}


