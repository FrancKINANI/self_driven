
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Project } from '@/lib/types';
import ContentCard from '@/components/ui/ContentCard';
import SearchBar from '@/components/ui/SearchBar';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // For static export, we'll use fallback data
        // In production, you'd load from your content management system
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
          },
          {
            id: 'computer-vision-surveillance',
            slug: 'computer-vision-surveillance',
            title: 'Computer Vision Surveillance',
            description: 'Real-time object detection and tracking system using YOLO v8 for security applications, capable of identifying and tracking multiple objects simultaneously.',
            date: '2024-01-20',
            tags: ['Computer Vision', 'AI', 'Security', 'Real-time'],
            tech: ['Python', 'OpenCV', 'YOLO', 'FastAPI', 'WebRTC'],
            github: 'https://github.com/selfdriven/cv-surveillance',
            live: 'https://cv-surveillance-demo.com',
            impact: '99.2% accuracy in object detection',
            status: 'completed',
            category: 'AI/ML',
            featured: false,
            published: true,
            image: 'https://readdy.ai/api/search-image?query=Computer%20vision%20surveillance%20system%20with%20multiple%20camera%20feeds%2C%20object%20detection%20bounding%20boxes%2C%20real-time%20tracking%20interface%2C%20security%20monitoring%20dashboard%20with%20AI%20analysis%20in%20dark%20theme%20with%20orange%20accents&width=600&height=400&seq=surveillance-system&orientation=landscape'
          },
          {
            id: 'blockchain-voting-system',
            slug: 'blockchain-voting-system',
            title: 'Blockchain Voting System',
            description: 'Decentralized voting platform built on Ethereum ensuring transparency and immutability of election results with zero-knowledge proof verification.',
            date: '2024-02-01',
            tags: ['Blockchain', 'Voting', 'Democracy', 'Zero-Knowledge'],
            tech: ['Solidity', 'React', 'IPFS', 'Metamask', 'zk-SNARKs'],
            github: 'https://github.com/selfdriven/blockchain-voting',
            live: 'https://blockchain-vote-demo.com',
            impact: 'Tested with 1000+ concurrent voters',
            status: 'completed',
            category: 'Blockchain',
            featured: false,
            published: true,
            image: 'https://readdy.ai/api/search-image?query=Blockchain%20voting%20system%20interface%20with%20digital%20ballots%2C%20encrypted%20votes%2C%20smart%20contract%20verification%2C%20democratic%20technology%20platform%20with%20secure%20voting%20mechanisms%20in%20cyberpunk%20style&width=600&height=400&seq=voting-blockchain&orientation=landscape'
          }
        ];

        setProjects(fallbackProjects);
        setFilteredProjects(fallbackProjects);
      } catch (err) {
        setError('Failed to load projects');
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    let filtered = projects;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(project => project.category === selectedCategory);
    }

    if (selectedStatus !== 'all') {
      filtered = filtered.filter(project => project.status === selectedStatus);
    }

    setFilteredProjects(filtered);
  }, [projects, selectedCategory, selectedStatus]);

  const categories = Array.from(new Set(projects.map(p => p.category)));
  const statuses = Array.from(new Set(projects.map(p => p.status)));
  const featuredProjects = projects.filter(p => p.featured);

  if (loading) {
    return (
      <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
        <div className="container mx-auto">
          <div className="text-center">
            <LoadingSpinner size="lg" className="mx-auto mb-4" />
            <p className="text-gray-400">Loading projects...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Projects</h1>
          <p className="text-red-400 mb-8">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-black rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
      <div className="container mx-auto">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors cursor-pointer mb-6"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Project Gallery</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A collection of real-world implementations spanning AI, robotics, and blockchain.
            Each project represents months of research, development, and iteration.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="w-full lg:w-96">
              <SearchBar placeholder="Search projects..." />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4">
              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-500"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-orange-500"
              >
                <option value="all">All Status</option>
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <div className="mb-20">
            <h2 className="text-3xl font-bold mb-8 text-orange-400">Featured Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <ContentCard
                  key={project.id}
                  content={project}
                  type="project"
                  featured={true}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Projects */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-white">
              All Projects ({filteredProjects.length})
            </h2>

            {/* Results count */}
            {filteredProjects.length !== projects.length && (
              <p className="text-gray-400">
                Showing {filteredProjects.length} of {projects.length} projects
              </p>
            )}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <ContentCard
                  key={project.id}
                  content={project}
                  type="project"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No projects found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedStatus('all');
                }}
                className="mt-4 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-black rounded-lg transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


