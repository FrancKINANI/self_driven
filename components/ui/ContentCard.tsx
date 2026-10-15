'use client';

import Link from 'next/link';
import { BlogPost, Project } from '@/lib/types';
import { assetSrc } from '@/lib/base-path';

interface ContentCardProps {
  content: BlogPost | Project;
  type: 'blog' | 'project';
  featured?: boolean;
  className?: string;
}

const STATUS_STYLES: Record<string, { dot: string; text: string; label: string }> = {
  completed: { dot: 'bg-emerald-400', text: 'text-emerald-400', label: 'shipped' },
  'in-progress': { dot: 'bg-amber-400', text: 'text-amber-400', label: 'building' },
  planned: { dot: 'bg-sky-400', text: 'text-sky-400', label: 'planned' },
};

export default function ContentCard({ content, type, featured = false, className = '' }: ContentCardProps) {
  const isProject = type === 'project';
  const project = isProject ? (content as Project) : null;
  const blog = !isProject ? (content as BlogPost) : null;

  const slug = content.slug || content.id;
  const getUrl = () => (type === 'project' ? `/projects/${slug}` : `/blog/${slug}`);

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

  const status = project?.status ? STATUS_STYLES[project.status] : null;

  return (
    <article
      className={`group panel glow-card relative overflow-hidden rounded-xl ${className}`}
    >
      {/* Status bar */}
      <div className="flex items-center justify-end gap-3 border-b border-white/5 bg-white/[0.02] px-4 py-2">
        {status ? (
          <span className={`flex shrink-0 items-center gap-1.5 font-maple text-[10px] uppercase tracking-widest ${status.text}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
        ) : featured ? (
          <span className="shrink-0 font-maple text-[10px] uppercase tracking-widest text-orange-400">
            ★ featured
          </span>
        ) : null}
      </div>

      {/* Preview pane */}
      {content.image && (
        <Link href={getUrl()} className="relative block h-44 overflow-hidden" aria-label={content.title}>
          {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> bakes in the GitHub Pages basePath; next/image's unoptimized mode drops it under configure-pages */}
          <img
            src={assetSrc(content.image)}
            alt={content.title}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
            draggable={false}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          {/* Scanline sweep on hover */}
          <div className="pointer-events-none absolute inset-0 translate-y-[-101%] bg-gradient-to-b from-transparent via-orange-400/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-y-[101%]" />
          <div className="pointer-events-none absolute inset-0 bg-[#05060b]/20" />
        </Link>
      )}

      <div className="p-5">
        {/* Readout line */}
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-maple text-[10px] uppercase tracking-widest text-gray-500">
          <span className="text-orange-400/80">{isProject ? '// project' : '// note'}</span>
          <span>{'category' in content ? content.category : 'build'}</span>
          <span>·</span>
          <span>{formatDate(content.date)}</span>
          {blog?.readTime && (
            <>
              <span>·</span>
              <span>{blog.readTime}</span>
            </>
          )}
        </div>

        {/* Title */}
        <h3 className="mb-2 font-maple text-lg font-bold leading-snug text-white transition-colors group-hover:text-orange-300">
          <Link href={getUrl()} className="cursor-pointer">
            {content.title}
          </Link>
        </h3>

        {/* Long-form copy — sans */}
        <p className="mb-4 text-sm leading-relaxed text-gray-400 line-clamp-3">
          {blog?.excerpt || content.description}
        </p>

        {/* Tech stack (projects) — terminal prompt style */}
        {project?.tech && project.tech.length > 0 ? (
          <div className="mb-4 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-maple text-xs">
            <span className="font-bold text-orange-400">$</span>
            {project.tech.slice(0, 4).map((tech, index) => (
              <span key={index} className="text-gray-400">
                {tech}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="text-gray-600">+{project.tech.length - 4}</span>
            )}
          </div>
        ) : content.tags.length > 0 ? (
          <div className="mb-4 flex flex-wrap gap-x-2.5 gap-y-1 font-maple text-xs">
            {content.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="text-orange-400/70">
                #{tag}
              </span>
            ))}
            {content.tags.length > 3 && (
              <span className="text-gray-600">+{content.tags.length - 3}</span>
            )}
          </div>
        ) : null}

        {/* Action row */}
        <div className="flex items-center justify-between border-t border-white/5 pt-4">
          <Link
            href={getUrl()}
            className="group/link inline-flex cursor-pointer items-center gap-2 font-maple text-xs font-semibold uppercase tracking-widest text-orange-400 transition-colors hover:text-orange-300"
          >
            {isProject ? 'open project' : 'read post'}
            <span className="transition-transform duration-300 group-hover/link:translate-x-1">
              ▸
            </span>
          </Link>

          {project?.github ? (
            <span className="flex items-center gap-2">
              {project.repoPrivate && (
                <span
                  className="font-maple text-[10px] uppercase tracking-widest text-gray-500"
                  title="Repository is private — access required"
                >
                  private
                </span>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={project.repoPrivate ? 'Private GitHub repository (access required)' : 'GitHub repository'}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-gray-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-400/60 hover:text-orange-400"
              >
                <i className={`${project.repoPrivate ? 'ri-lock-line' : 'ri-github-line'} text-sm`}></i>
              </a>
            </span>
          ) : (
            <span className="font-maple text-[10px] uppercase tracking-widest text-gray-600">
              {isProject ? 'roadmap' : 'public'}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}