import Link from 'next/link';
import type { Project } from '@/lib/types';
import { getProjectStatus, projectContext, projectProof } from '@/lib/projects';
import Icon from './Icon';
import SafeImage from './SafeImage';
import StatusBadge from './StatusBadge';

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export default function ProjectFeatureCard({ project }: { project: Project }) {
  const slug = project.slug || project.id;
  const href = `/projects/${slug}`;
  const status = getProjectStatus(project);
  const alt = `Conceptual cover illustration for ${project.title} (${project.tags.slice(0, 3).join(', ')})`;

  return (
    <article className="feature-card">
      {project.image && (
        <div className="feature-media">
          <Link href={href} tabIndex={-1} aria-hidden="true">
            <SafeImage src={project.image} alt={alt} />
          </Link>
        </div>
      )}
      <div className="feature-body">
        <div className="feature-meta">
          <StatusBadge project={project} />
          <span className="meta">{project.category}</span>
          <span className="meta">
            <span className="meta-sep">·</span>
            {formatDate(project.date)}
          </span>
        </div>
        <h3 className="feature-title">
          <Link href={href}>{project.title}</Link>
        </h3>
        <p className="feature-context">{projectContext(project)}</p>
        <p className="proof">
          <span className="proof-label">{status.label === 'Planned' ? 'State' : 'Evidence'}</span>
          {projectProof(project)}
        </p>
        <div className="feature-links">
          <Link href={href} className="text-link">
            Read case study
            <Icon name="arrow-right" size={14} />
          </Link>
          {project.github && !project.repoPrivate && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
              aria-label={`${project.title} source code on GitHub`}
            >
              Code
              <Icon name="arrow-up-right" size={13} />
            </a>
          )}
          {project.github && project.repoPrivate && (
            <span className="meta inline-flex items-center gap-1">
              <Icon name="lock" size={12} />
              Private repository
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
