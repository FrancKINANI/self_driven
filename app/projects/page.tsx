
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
        // For static export, we'll load from our JSON files
        const projectsData = [
          await import('../../content/projects/neural-trading-bot.json').then(m => m.default),
          await import('../../content/projects/ai-content-generator.json').then(m => m.default),
          await import('../../content/projects/blockchain-voting-system.json').then(m => m.default),
          await import('../../content/projects/autonomous-drone-swarm.json').then(m => m.default),
          await import('../../content/projects/sample-project.json').then(m => m.default),
          await import('../../content/projects/computer-vision-surveillance.json').then(m => m.default),
          await import('../../content/projects/defi-yield-optimizer.json').then(m => m.default),
          await import('../../content/projects/smart-home-automation.json').then(m => m.default),
        ];

        const fallbackProjects: Project[] = projectsData.map(project => ({
          ...project,
          // Ensure required fields are present
          slug: project.slug || project.id,
          published: project.published !== false,
        }));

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


