'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { Project, ProjectStatus } from '@/lib/types';
import { STATUS_META, shortenText } from '@/lib/projects';
import StatusBadge from '@/components/ui/StatusBadge';
import SafeImage from '@/components/ui/SafeImage';
import Icon from '@/components/ui/Icon';

const STATUS_ORDER: ProjectStatus[] = ['building', 'prototype', 'completed'];

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [view, setView] = useState<'cards' | 'list'>('list');

  const categories = useMemo(
    () => [...new Set(projects.map((p) => p.category).filter(Boolean))].sort(),
    [projects]
  );

  const statuses = useMemo(
    () => STATUS_ORDER.filter((s) => projects.some((p) => p.status === s)),
    [projects]
  );

  const hasFilters = Boolean(query.trim() || category || status);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (status && project.status !== status) return false;
      if (category && project.category !== category) return false;
      if (!needle) return true;
      const haystack = [
        project.title,
        project.description,
        project.problem || '',
        project.category,
        ...(project.tags || []),
        ...(project.tech || []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [projects, query, category, status]);

  const clearFilters = () => {
    setQuery('');
    setCategory('');
    setStatus('');
  };

  return (
    <>
      <div className="explorer-toolbar">
        <div className="search-field">
          <Icon name="search" size={16} />
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name, topic or stack…"
            className="search-input"
          />
        </div>

        <div className="filter-row" role="group" aria-label="Filter by state">
          <span className="filter-label">State</span>
          <button
            type="button"
            className="filter-pill"
            aria-pressed={status === ''}
            onClick={() => setStatus('')}
          >
            All
          </button>
          {statuses.map((s) => (
            <button
              key={s}
              type="button"
              className="filter-pill"
              aria-pressed={status === s}
              onClick={() => setStatus(s)}
              title={STATUS_META[s].description}
            >
              {STATUS_META[s].label}
            </button>
          ))}
        </div>

        <div className="filter-row" role="group" aria-label="Filter by category">
          <span className="filter-label">Category</span>
          <button
            type="button"
            className="filter-pill"
            aria-pressed={category === ''}
            onClick={() => setCategory('')}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className="filter-pill"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="filter-row" role="group" aria-label="Display mode">
          <span className="filter-label">View</span>
          <button
            type="button"
            className="filter-pill"
            aria-pressed={view === 'cards'}
            onClick={() => setView('cards')}
          >
            <Icon name="grid" size={13} />
            Cards
          </button>
          <button
            type="button"
            className="filter-pill"
            aria-pressed={view === 'list'}
            onClick={() => setView('list')}
          >
            <Icon name="list" size={13} />
            List
          </button>
        </div>
      </div>

      <div className="explorer-count">
        <span aria-live="polite">
          Showing {filtered.length} of {projects.length} projects
        </span>
        {hasFilters && (
          <button type="button" className="link-button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <p className="empty-state">No projects match the current filters.</p>
      ) : view === 'cards' ? (
        <ul className="project-card-grid">
          {filtered.map((project) => {
            const slug = project.slug || project.id;
            return (
              <li key={project.id} className="project-card">
                {project.image && (
                  <Link
                    href={`/projects/${slug}`}
                    className="project-card-media"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <SafeImage
                      src={project.image}
                      alt={`Conceptual cover illustration for ${project.title}`}
                    />
                  </Link>
                )}
                <div className="project-card-body">
                  <div className="row-meta" style={{ marginTop: 0 }}>
                    <StatusBadge project={project} />
                    <span className="meta">{project.category}</span>
                    <span className="meta">
                      <span className="meta-sep">·</span>
                      {formatDate(project.date)}
                    </span>
                  </div>
                  <h3 className="project-card-title">
                    <Link href={`/projects/${slug}`}>{project.title}</Link>
                  </h3>
                  <p className="project-card-summary">
                    {shortenText(project.problem || project.description, 140)}
                  </p>
                  <div className="project-card-links">
                    <Link href={`/projects/${slug}`} className="text-link">
                      Case study
                      <Icon name="arrow-right" size={14} />
                    </Link>
                    {project.github && !project.repoPrivate && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                        style={{ fontWeight: 500 }}
                        aria-label={`${project.title} source code on GitHub`}
                      >
                        Code
                        <Icon name="arrow-up-right" size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="row-list">
          {filtered.map((project) => {
            const slug = project.slug || project.id;
            return (
              <li key={project.id} className="row-item">
                <div className="row-main">
                  <div className="row-meta" style={{ marginTop: 0, marginBottom: '0.35rem' }}>
                    <StatusBadge project={project} />
                    <span className="meta">{project.category}</span>
                    <span className="meta">
                      <span className="meta-sep">·</span>
                      {formatDate(project.date)}
                    </span>
                  </div>
                  <h3 className="row-title">
                    <Link href={`/projects/${slug}`}>{project.title}</Link>
                  </h3>
                  <p className="row-summary">
                    {shortenText(project.problem || project.description, 190)}
                  </p>
                </div>
                <div className="row-aside">
                  <Link href={`/projects/${slug}`} className="text-link">
                    Case study
                    <Icon name="arrow-right" size={14} />
                  </Link>
                  {project.github && !project.repoPrivate && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                      style={{ fontWeight: 500 }}
                      aria-label={`${project.title} source code on GitHub`}
                    >
                      Code
                      <Icon name="arrow-up-right" size={13} />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
