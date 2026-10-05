'use client';

import { useMemo, useState } from 'react';
import { Project } from '@/lib/types';
import ContentCard from '@/components/ui/ContentCard';
import Reveal from '@/components/ui/Reveal';

const STATUS_ORDER: Project['status'][] = ['completed', 'in-progress', 'planned'];
const STATUS_META: Record<string, { label: string; dot: string; text: string }> = {
  completed: { label: 'shipped', dot: 'bg-emerald-400', text: 'text-emerald-400' },
  'in-progress': { label: 'building', dot: 'bg-amber-400', text: 'text-amber-400' },
  planned: { label: 'planned', dot: 'bg-sky-400', text: 'text-sky-400' },
};

const FOCUS_ORDER = ['models', 'systems', 'deployment'] as const;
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

/** A single row of filter pills: label + options, one active at a time. */
function PillRow({
  label,
  options,
  active,
  onSelect,
}: {
  label: string;
  options: { value: string; label?: string; dot?: string; text?: string }[];
  active: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
      <span className="shrink-0 font-maple text-[10px] uppercase tracking-widest text-gray-500">
        {'//'} {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = active === option.value;
          return (
            <button
              key={option.value || 'all'}
              onClick={() => onSelect(option.value)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 font-maple text-xs transition-all duration-300 ${
                isActive
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30'
                  : 'border border-white/10 bg-white/[0.03] text-gray-300 hover:border-orange-400/40 hover:text-white'
              }`}
            >
              {option.dot && <span className={`h-1.5 w-1.5 rounded-full ${option.dot}`} />}
              {option.label ?? option.value}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState('');
  const [tech, setTech] = useState('');
  const [status, setStatus] = useState('');

  const categories = useMemo(
    () => [...new Set(projects.map((p) => p.category).filter(Boolean))].sort(),
    [projects]
  );

  // Ordered by how many projects use a technology, then alphabetically, so the
  // most representative filters come first.
  const techOptions = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((project) => {
      (project.tech || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1));
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([value]) => value);
  }, [projects]);

  const statuses = useMemo(
    () => STATUS_ORDER.filter((s) => projects.some((p) => p.status === s)),
    [projects]
  );

  const hasFilters = Boolean(category || tech || status);

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (!status || p.status === status) &&
          (!category || p.category === category) &&
          (!tech || (p.tech || []).includes(tech))
      ),
    [projects, category, tech, status]
  );

  const grouped = useMemo(
    () =>
      FOCUS_ORDER.map((focus) => ({
        focus,
        meta: FOCUS_META[focus],
        items: filtered.filter((p) => p.focus === focus),
      })).filter((group) => group.items.length > 0),
    [filtered]
  );

  return (
    <>
      {/* Filter pills */}
      <div className="fade-in-up mb-12 space-y-5 rounded-xl border border-white/10 bg-white/[0.02] p-5">
        <PillRow
          label="status"
          active={status}
          onSelect={setStatus}
          options={[
            { value: '', label: 'all' },
            ...statuses.map((s) => ({
              value: s,
              label: STATUS_META[s].label,
              dot: STATUS_META[s].dot,
              text: STATUS_META[s].text,
            })),
          ]}
        />
        <PillRow
          label="category"
          active={category}
          onSelect={setCategory}
          options={[
            { value: '', label: 'all' },
            ...categories.map((c) => ({ value: c })),
          ]}
        />
        <PillRow
          label="tech"
          active={tech}
          onSelect={setTech}
          options={[
            { value: '', label: 'all' },
            ...techOptions.map((t) => ({ value: t })),
          ]}
        />
        {hasFilters && (
          <button
            onClick={() => {
              setCategory('');
              setTech('');
              setStatus('');
            }}
            className="cursor-pointer font-maple text-[10px] uppercase tracking-widest text-gray-500 transition-colors hover:text-orange-400"
          >
            {'//'} clear filters
          </button>
        )}
      </div>

      <div className="space-y-16">
        {grouped.map((group) => (
          <section key={group.focus}>
            <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div className="flex items-center gap-3">
                <i className={`${group.meta.icon} text-2xl text-orange-400`}></i>
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{group.meta.label}</h2>
              </div>
              <p className="max-w-xl text-sm text-gray-500">{group.meta.blurb}</p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {group.items.map((project, index) => (
                <Reveal key={project.id} delay={(index % 3) * 90}>
                  <ContentCard content={project} type="project" />
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-lg text-gray-400">No projects match the current filters.</p>
          </div>
        )}
      </div>

      <div className="mt-8 text-center font-maple text-[10px] uppercase tracking-widest text-gray-500">
        showing {filtered.length} of {projects.length} projects
      </div>
    </>
  );
}
