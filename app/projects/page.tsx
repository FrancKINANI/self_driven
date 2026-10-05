'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import ContentCard from '@/components/ui/ContentCard';
import Reveal from '@/components/ui/Reveal';

interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  tech: string[];
  github?: string;
  live?: string;
  demo?: string;
  impact: string;
  status: 'completed' | 'in-progress' | 'planned';
  category: string;
  featured?: boolean;
  published?: boolean;
  image?: string;
  screenshots?: string[];
  features?: string[];
  challenges?: string[];
  learnings?: string[];
  focus?: 'models' | 'systems' | 'deployment';
  signature?: boolean;
  problem?: string;
  system?: string;
  constraints?: string[];
  decisions?: Array<{ decision: string; why: string; tradeOff: string }>;
  evaluation?: string[];
  failureModes?: string[];
  limitations?: string[];
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filters, setFilters] = useState<{
    category: string;
    tech: string;
    status: string;
  }>({
    category: '',
    tech: '',
    status: '',
  });
  const [loading, setLoading] = useState(true);

  // Load projects from the public manifest
  useEffect(() => {
    async function loadProjects() {
      try {
        // Use same base path logic as assetSrc for GitHub Pages deployment
        const basePath =
          typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_BASE_PATH || '' : '';
        const projectsUrl = basePath ? `${basePath}/projects.json` : '/projects.json';
        const response = await fetch(projectsUrl);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProjects(data);
      } catch (error) {
        console.error('Failed to load projects manifest:', error);
        // Fallback to empty array if manifest fails to load
        setProjects([]);
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  // Get unique categories and tech stack for filter options
  const categories = useMemo(() => {
    return [...new Set(projects.map(p => p.category).filter(Boolean))];
  }, [projects]);

  const techStack = useMemo(() => {
    const techSet = new Set<string>();
    projects.forEach(project => {
      (project.tech || []).forEach(tech => techSet.add(tech));
    });
    return Array.from(techSet).sort();
  }, [projects]);

  // Filter projects based on selected filters
  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      // Skip unpublished projects
      if (!project.published) return false;
      
      // Status filter
      if (filters.status && project.status !== filters.status) return false;
      
      // Category filter
      if (filters.category && project.category !== filters.category) return false;
      
      // Tech filter
      if (filters.tech && !(project.tech || []).includes(filters.tech)) return false;
      
      return true;
    });
  }, [projects, filters]);

  // Group filtered projects by focus area
  const FOCUS_ORDER = ['models', 'systems', 'deployment'];
  const FOCUS_META: Record<string, { label: string; icon: string; blurb: string }> = {
    models: {
      label: 'Models',
      icon: 'ri-brain-line',
      blurb: 'Understanding and evaluating the model itself — local LLMs, RAG, computer vision.',
    },
    systems: {
      label: 'Systems',
      icon: 'ri-stack-line',
      blurb: 'The engineering around the model — agents, orchestration, trust boundaries.',
    },
    deployment: {
      label: 'Deployment',
      icon: 'ri-rocket-line',
      blurb: 'Getting models onto real hardware — edge AI, quantization, constrained environments.',
    },
  };

  const grouped = useMemo(() => {
    return FOCUS_ORDER.map((focus) => ({
      focus,
      meta: FOCUS_META[focus],
      items: filteredProjects.filter((p) => p.focus === focus),
    })).filter((group) => group.items.length > 0);
  }, [filteredProjects]);

  if (loading) {
    return (
      <div className="min-h-screen px-6 pb-16 pt-28 flex items-center justify-center">
        <p className="text-gray-400">Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 pb-16 pt-28">
      <div className="container mx-auto">
        {/* Filter Controls */}
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-400">Filter by:</span>
            <select 
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              className="border border-gray-600 rounded px-3 py-1 bg-gray-800 text-white"
            >
              <option value="">All Status</option>
              <option value="completed">Completed</option>
              <option value="in-progress">In Progress</option>
              <option value="planned">Planned</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-400">Category:</span>
            <select 
              value={filters.category}
              onChange={(e) => setFilters(prev => ({ ...prev, category: e.target.value }))}
              className="border border-gray-600 rounded px-3 py-1 bg-gray-800 text-white"
            >
              <option value="">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-400">Tech:</span>
            <select 
              value={filters.tech}
              onChange={(e) => setFilters(prev => ({ ...prev, tech: e.target.value }))}
              className="border border-gray-600 rounded px-3 py-1 bg-gray-800 text-white"
            >
              <option value="">All Tech</option>
              {techStack.map(tech => (
                <option key={tech} value={tech}>{tech}</option>
              ))}
            </select>
          </div>
          
          <button
            onClick={() => setFilters({ category: '', tech: '', status: '' })}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors"
          >
            Clear Filters
          </button>
        </div>

        {/* Active Filters Display */}
        {Object.values(filters).some(Boolean) && (
          <div className="mb-6 flex flex-wrap gap-2">
            {filters.status && (
              <span className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded text-xs">
                Status: {filters.status} 
                <button onClick={(e) => {
                  e.stopPropagation();
                  setFilters(prev => ({ ...prev, status: '' }));
                }} className="ml-2 text-gray-400 hover:text-white">×</button>
              </span>
            )}
            {filters.category && (
              <span className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded text-xs">
                Category: {filters.category}
                <button onClick={(e) => {
                  e.stopPropagation();
                  setFilters(prev => ({ ...prev, category: '' }));
                }} className="ml-2 text-gray-400 hover:text-white">×</button>
              </span>
            )}
            {filters.tech && (
              <span className="bg-gray-700/50 text-gray-300 px-3 py-1 rounded text-xs">
                Tech: {filters.tech}
                <button onClick={(e) => {
                  e.stopPropagation();
                  setFilters(prev => ({ ...prev, tech: '' }));
                }} className="ml-2 text-gray-400 hover:text-white">×</button>
              </span>
            )}
          </div>
        )}

        <div className="text-center mb-14">
          <p className="fade-in-up mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
            shipped & shipping
          </p>
          <h1 className="fade-in-up text-4xl md:text-6xl font-extrabold tracking-tight mb-6" style={{ animationDelay: '80ms' }}>
            Projects with
            <span className="text-gradient block">real commit history.</span>
          </h1>
          <p className="fade-in-up text-xl text-gray-400 max-w-3xl mx-auto" style={{ animationDelay: '160ms' }}>
            Every project is engineering evidence along one trajectory — from understanding a model,
            to building the system around it, to shipping it on constrained hardware.
          </p>
        </div>

        {/* Trajectory strip */}
        <div className="fade-in-up mx-auto mb-16 max-w-3xl">
          <div className="flex items-center justify-center gap-2 md:gap-3 text-xs md:text-sm font-maple uppercase tracking-widest text-gray-500">
            {['Models', 'Systems', 'Deployment', 'Production'].map((step, i, arr) => (
              <span key={step} className="flex items-center gap-2 md:gap-3">
                <span className={i === arr.length - 1 ? 'text-orange-400' : ''}>{step}</span>
                {i < arr.length - 1 && <i className="ri-arrow-right-line text-orange-400/70"></i>}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-16">
          {grouped.map((group) => (
            <section key={group.focus}>
              <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-2">
                <div className="flex items-center gap-3">
                  <i className={`${group.meta.icon} text-2xl text-orange-400`}></i>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{group.meta.label}</h2>
                </div>
                <p className="text-sm text-gray-500 max-w-xl">{group.meta.blurb}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {group.items.map((project, index) => (
                  <Reveal key={project.id} delay={(index % 3) * 90}>
                    <ContentCard content={project} type="project" />
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-400 text-lg">No projects match the current filters.</p>
            </div>
          )}
        </div>
        
        {/* Show total count */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          Showing {filteredProjects.length} of {projects.filter(p => p.published).length} projects
        </div>
      </div>
    </div>
  );
}