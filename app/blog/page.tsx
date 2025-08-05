
'use client';

import Link from 'next/link';
import { useState } from 'react';

const articles = [
  {
    id: 'the-art-of-learning-complex-systems-alone',
    title: "The Art of Learning Complex Systems Alone",
    excerpt: "How I built my own curriculum to master AI, robotics, and blockchain without traditional education. A framework for ambitious autodidacts.",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "Learning",
    image: "https://readdy.ai/api/search-image?query=Person%20studying%20complex%20diagrams%20and%20code%20on%20multiple%20monitors%20in%20a%20dark%20room%2C%20books%20about%20AI%20and%20robotics%20scattered%20around%2C%20self-learning%20environment%20with%20neural%20network%20visualizations%20and%20technical%20documentation&width=400&height=250&seq=learning-article-full&orientation=landscape"
  },
  {
    id: 'building-my-first-neural-network-trading-bot',
    title: "Building My First Neural Network Trading Bot",
    excerpt: "From concept to deployment: the technical journey of creating an AI system that trades cryptocurrencies. Lessons learned and performance metrics.",
    date: "2024-02-20",
    readTime: "12 min read",
    category: "Technical",
    image: "https://readdy.ai/api/search-image?query=Neural%20network%20architecture%20diagram%20overlaid%20on%20cryptocurrency%20price%20charts%2C%20code%20snippets%20showing%20trading%20algorithms%2C%20dark%20theme%20with%20orange%20highlights%20and%20financial%20data%20visualization&width=400&height=250&seq=trading-article-full&orientation=landscape"
  },
  {
    id: 'hello-world',
    title: "Hello World: My First AI Project",
    excerpt: "This is my very first blog post on SelfDriven.ai! Here, I share my journey of building my first neural network from scratch.",
    date: "2025-07-29",
    readTime: "5 min read",
    category: "Learning",
    image: "https://readdy.ai/api/search-image?query=First%20AI%20project%20with%20neural%20network%20code%20on%20screen%2C%20beginner%20programmer%20workspace%2C%20learning%20artificial%20intelligence%20setup%20with%20books%20and%20notes&width=400&height=250&seq=hello-world-ai&orientation=landscape"
  },
  {
    id: 'my-journey-into-robotics',
    title: "My Journey Into Robotics: From Code to Hardware",
    excerpt: "My transition from pure software development to robotics was both challenging and incredibly rewarding.",
    date: "2024-06-15",
    readTime: "10 min read",
    category: "Technical",
    image: "https://readdy.ai/api/search-image?query=Robotics%20workshop%20with%20autonomous%20rover%2C%20ROS%20development%20environment%2C%20hardware%20components%2C%20sensors%20and%20actuators%2C%20engineering%20workspace&width=400&height=250&seq=robotics-journey&orientation=landscape"
  }
];

const categories = ["All", "Learning", "Technical"];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredArticles = activeCategory === "All" 
    ? articles 
    : articles.filter(article => article.category === activeCategory);

  return (
    <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
      <div className="container mx-auto">
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors cursor-pointer mb-6"
          >
            <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center mr-2"></i>
            Back to Home
          </Link>
        </div>

        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Tech Lab Notes</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Deep dives into AI, robotics, and crypto development. Real experiences, lessons learned, 
            and insights from building complex systems independently.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                activeCategory === category
                  ? 'border-orange-500 bg-orange-500 text-black'
                  : 'border-orange-500/30 text-orange-400 hover:bg-orange-500/10'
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
                  <span>{article.date}</span>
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
                  <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center ml-2"></i>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <div className="text-center py-16">
            <i className="ri-file-search-line text-4xl text-gray-500 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No articles found</h3>
            <p className="text-gray-500">Try selecting a different category</p>
          </div>
        )}

        <div className="text-center mt-16">
          <p className="text-gray-400 mb-4">Want to stay updated with new articles?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://dev.to" 
              className="inline-flex items-center px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap text-white"
            >
              <i className="ri-code-line w-5 h-5 flex items-center justify-center mr-2"></i>
              Follow on Dev.to
            </a>
            <a 
              href="https://linkedin.com" 
              className="inline-flex items-center px-6 py-3 bg-orange-500 hover:bg-orange-600 text-black rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-linkedin-line w-5 h-5 flex items-center justify-center mr-2"></i>
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
