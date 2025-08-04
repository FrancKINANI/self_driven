'use client';

import Link from 'next/link';
import Image from 'next/image';
import { BlogPost, Project } from '@/lib/types';

interface ContentCardProps {
  content: BlogPost | Project;
  type: 'blog' | 'project';
  featured?: boolean;
  className?: string;
}

export default function ContentCard({ content, type, featured = false, className = "" }: ContentCardProps) {
  const isProject = type === 'project';
  const project = isProject ? (content as Project) : null;
  const blog = !isProject ? (content as BlogPost) : null;

  const getUrl = () => {
    return `/${type}/${content.slug || content.id}`;
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/20 text-green-400';
      case 'in-progress':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'planned':
        return 'bg-blue-500/20 text-blue-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <article 
      className={`
        bg-gray-800/80 rounded-2xl overflow-hidden shadow-2xl 
        hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1
        ${featured ? 'ring-2 ring-orange-500/30' : ''}
        ${className}
      `}
    >
      {/* Image */}
      {content.image && (
        <div className="h-48 overflow-hidden relative">
          <Image
            src={content.image}
            alt={content.title}
            fill
            className="object-cover object-top hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={(e) => {
              // Fallback to a placeholder or hide the image
              e.currentTarget.style.display = 'none';
            }}
          />
          {featured && (
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-orange-500 text-black text-sm font-semibold rounded-full">
                Featured
              </span>
            </div>
          )}
        </div>
      )}

      <div className="p-6">
        {/* Header with metadata */}
        <div className="flex items-center gap-4 mb-3 text-sm text-gray-400">
          <span className="px-2 py-1 bg-orange-500/20 text-orange-400 rounded">
            {'category' in content ? content.category : type}
          </span>
          <span>{formatDate(content.date)}</span>
          {blog?.readTime && <span>{blog.readTime}</span>}
          {project?.status && (
            <span className={`px-2 py-1 rounded text-xs ${getStatusColor(project.status)}`}>
              {project.status.replace('-', ' ')}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold mb-3 text-white hover:text-orange-300 transition-colors">
          <Link href={getUrl()} className="cursor-pointer">
            {content.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="text-gray-300 mb-4 leading-relaxed line-clamp-3">
          {blog?.excerpt || content.description}
        </p>

        {/* Tech stack for projects */}
        {project?.tech && project.tech.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {project.tech.slice(0, 4).map((tech, index) => (
                <span 
                  key={index} 
                  className="px-2 py-1 bg-gray-700/50 text-gray-300 text-sm rounded"
                >
                  {tech}
                </span>
              ))}
              {project.tech.length > 4 && (
                <span className="px-2 py-1 bg-gray-700/50 text-gray-400 text-sm rounded">
                  +{project.tech.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Impact for projects */}
        {project?.impact && (
          <div className="flex items-center text-green-400 text-sm mb-4">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>{project.impact}</span>
          </div>
        )}

        {/* Tags */}
        {content.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {content.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-orange-500/10 text-orange-400 text-xs rounded"
              >
                #{tag}
              </span>
            ))}
            {content.tags.length > 3 && (
              <span className="text-xs text-gray-500">
                +{content.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3">
          <Link 
            href={getUrl()}
            className="flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-black rounded-lg transition-colors cursor-pointer whitespace-nowrap font-medium"
          >
            {type === 'blog' ? 'Read More' : 'View Project'}
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          {/* Project-specific buttons */}
          {project && (
            <>
              {project.github && (
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                  </svg>
                  Code
                </a>
              )}

              {project.live && (
                <a 
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live
                </a>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
