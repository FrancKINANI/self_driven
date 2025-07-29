
'use client';

import Link from 'next/link';

const articles = [
  {
    id: 1,
    title: "The Art of Learning Complex Systems Alone",
    excerpt: "How I built my own curriculum to master AI, robotics, and blockchain without traditional education. A framework for ambitious autodidacts.",
    date: "2024-01-15",
    readTime: "8 min read",
    category: "Learning",
    image: "https://readdy.ai/api/search-image?query=Person%20studying%20complex%20diagrams%20and%20code%20on%20multiple%20monitors%20in%20a%20dark%20room%2C%20books%20about%20AI%20and%20robotics%20scattered%20around%2C%20self-learning%20environment%20with%20neural%20network%20visualizations%20and%20technical%20documentation&width=400&height=250&seq=learning-article&orientation=landscape"
  },
  {
    id: 2,
    title: "Building My First Neural Network Trading Bot",
    excerpt: "From concept to deployment: the technical journey of creating an AI system that trades cryptocurrencies. Lessons learned and performance metrics.",
    date: "2024-01-10",
    readTime: "12 min read",
    category: "AI",
    image: "https://readdy.ai/api/search-image?query=Neural%20network%20architecture%20diagram%20overlaid%20on%20cryptocurrency%20price%20charts%2C%20code%20snippets%20showing%20trading%20algorithms%2C%20dark%20theme%20with%20orange%20highlights%20and%20financial%20data%20visualization&width=400&height=250&seq=trading-article&orientation=landscape"
  },
  {
    id: 3,
    title: "Why I Choose to Stay Anonymous in Tech",
    excerpt: "The power of building a reputation through work, not personal branding. How anonymity enables focus on what truly matters: the code and impact.",
    date: "2024-01-05",
    readTime: "6 min read",
    category: "Philosophy",
    image: "https://readdy.ai/api/search-image?query=Anonymous%20figure%20silhouette%20working%20on%20computer%20with%20code%20and%20digital%20projects%2C%20mysterious%20tech%20workspace%20with%20glowing%20screens%2C%20privacy%20and%20focus%20concept%20in%20dark%20cyberpunk%20aesthetic&width=400&height=250&seq=anonymous-article&orientation=landscape"
  }
];

export default function BlogPreview() {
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
        
        <div className="text-center mt-12">
          <Link 
            href="/blog" 
            className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-black font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            View All Articles
            <i className="ri-arrow-right-line w-5 h-5 flex items-center justify-center ml-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
