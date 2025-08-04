
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Project } from '@/lib/types';
import ContentCard from '@/components/ui/ContentCard';

export default function FeaturedProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedProjects = async () => {
      try {
        // For static export, we'll use a fallback approach
        // In a real deployment, you'd import the content manager directly
        const fallbackProjects: Project[] = [
          {
            id: 'neural-trading-bot',
            slug: 'neural-trading-bot',
            title: 'Neural Trading Bot',
            description: 'An AI-powered cryptocurrency trading bot using deep reinforcement learning to analyze market patterns and execute trades with 73% accuracy rate.',
            date: '2024-01-10',
            tags: ['AI', 'Trading', 'Machine Learning', 'Cryptocurrency'],
            tech: ['Python', 'TensorFlow', 'Binance API', 'Docker', 'Redis', 'PostgreSQL'],
            github: 'https://github.com/selfdriven/neural-trading-bot',
            live: 'https://trading-bot-demo.com',
            impact: 'Generated 24% ROI over 6 months',
            status: 'completed',
            category: 'AI/ML',
            featured: true,
            published: true,
            image: 'https://readdy.ai/api/search-image?query=Advanced%20AI%20trading%20bot%20interface%20with%20cryptocurrency%20charts%2C%20neural%20network%20visualizations%2C%20and%20real-time%20market%20data%20displays%20in%20dark%20blue%20theme%20with%20glowing%20orange%20accents%2C%20futuristic%20financial%20dashboard&width=600&height=400&seq=trading-bot&orientation=landscape'
          },
          {
            id: 'autonomous-drone-swarm',
            slug: 'autonomous-drone-swarm',
            title: 'Autonomous Drone Swarm',
            description: 'Multi-agent robotics system where drones collaborate to map unknown environments using distributed SLAM algorithms and edge computing.',
            date: '2024-02-15',
            tags: ['Robotics', 'AI', 'Computer Vision', 'Distributed Systems'],
            tech: ['ROS2', 'C++', 'OpenCV', 'Raspberry Pi', 'SLAM', 'ArduPilot'],
            github: 'https://github.com/selfdriven/drone-swarm',
            live: 'https://drone-swarm-simulator.com',
            impact: 'Successfully mapped 500m² warehouse in 12 minutes',
            status: 'completed',
            category: 'Robotics',
            featured: true,
            published: true,
            image: 'https://readdy.ai/api/search-image?query=Autonomous%20drone%20swarm%20flying%20in%20formation%20with%20advanced%20sensors%20and%20cameras%2C%20high-tech%20robotics%20laboratory%20environment%20with%20multiple%20drones%2C%20futuristic%20warehouse%20mapping%20system%20with%20orange%20LED%20indicators&width=600&height=400&seq=drone-swarm&orientation=landscape'
          },
          {
            id: 'defi-yield-optimizer',
            slug: 'defi-yield-optimizer',
            title: 'DeFi Yield Optimizer',
            description: 'Smart contract system that automatically optimizes yield farming strategies across multiple protocols, reducing gas costs by 40% through batched transactions.',
            date: '2024-03-01',
            tags: ['Blockchain', 'DeFi', 'Smart Contracts', 'Web3'],
            tech: ['Solidity', 'Web3.js', 'Hardhat', 'React', 'Ethers.js'],
            github: 'https://github.com/selfdriven/defi-optimizer',
            live: 'https://defi-optimizer-app.com',
            impact: 'Managed $50K TVL with 18% APY',
            status: 'completed',
            category: 'Blockchain',
            featured: true,
            published: true,
            image: 'https://readdy.ai/api/search-image?query=DeFi%20yield%20farming%20dashboard%20with%20smart%20contracts%20visualization%2C%20blockchain%20nodes%2C%20and%20cryptocurrency%20tokens%20flowing%20through%20decentralized%20networks%2C%20dark%20interface%20with%20orange%20highlights%20and%20geometric%20patterns&width=600&height=400&seq=defi-optimizer&orientation=landscape'
          }
        ];

        setProjects(fallbackProjects);
      } catch (err) {
        setError('Failed to load projects');
        console.error('Error fetching featured projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProjects();
  }, []);

  if (loading) {
    return (
      <section className="py-20 px-6 bg-gray-800/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Real implementations, not just concepts. Each project tackles complex problems with innovative solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-900/80 rounded-2xl overflow-hidden shadow-2xl animate-pulse">
                <div className="h-48 bg-gray-700"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-700 rounded mb-3"></div>
                  <div className="h-4 bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-700 rounded mb-4"></div>
                  <div className="flex gap-2 mb-4">
                    <div className="h-6 w-16 bg-gray-700 rounded"></div>
                    <div className="h-6 w-20 bg-gray-700 rounded"></div>
                  </div>
                  <div className="flex gap-3">
                    <div className="h-10 w-20 bg-gray-700 rounded"></div>
                    <div className="h-10 w-16 bg-gray-700 rounded"></div>
                  </div>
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
      <section className="py-20 px-6 bg-gray-800/50">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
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
    <section className="py-20 px-6 bg-gray-800/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Real implementations, not just concepts. Each project tackles complex problems with innovative solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ContentCard
              key={project.id}
              content={project}
              type="project"
              featured={true}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-black font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            View All Projects
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}


