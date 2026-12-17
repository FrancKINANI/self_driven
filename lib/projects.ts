import type { Project, ProjectStatus } from './types';

export interface StatusMeta {
  label: string;
  className: string;
  description: string;
}

export const STATUS_META: Record<ProjectStatus, StatusMeta> = {
  planned: {
    label: 'Planned',
    className: 'status-planned',
    description: 'Intent or specification — not built yet',
  },
  building: {
    label: 'Building',
    className: 'status-building',
    description: 'Under active development',
  },
  prototype: {
    label: 'Prototype',
    className: 'status-prototype',
    description: 'Working prototype — not production',
  },
  completed: {
    label: 'Completed',
    className: 'status-completed',
    description: 'Finished project, course or artefact',
  },
  study: {
    label: 'Reference study',
    className: 'status-study',
    description: "Reading notes on someone else's project",
  },
};

export function getProjectStatus(project: Project): StatusMeta {
  if (project.status === 'study' || project.category === 'Open Source Study') {
    return STATUS_META.study;
  }
  return STATUS_META[project.status] ?? STATUS_META.planned;
}

// Curated selections: flagged in one place instead of being scattered across pages.
// Home shows three maximum; the Projects page shows the same three plus one more.
export const HOME_PROJECT_SLUGS = [
  'notebooklm-local',
  'art-context-engine',
  'maritime-edge-ai-intel-platform',
];

export const SELECTED_PROJECT_SLUGS = [
  ...HOME_PROJECT_SLUGS,
  'industrial-anomaly-detection',
];

export const SELECTED_NOTE_SLUGS = [
  'subtext-sourced-art-context-engine',
  'industrial-anomaly-detection-mvtec',
  'ai-agent-workflows-2026',
];

export function pickBySlugs<T extends { slug?: string; id: string }>(items: T[], slugs: string[]): T[] {
  const bySlug = new Map(items.map((item) => [item.slug || item.id, item]));
  return slugs.map((slug) => bySlug.get(slug)).filter((item): item is T => Boolean(item));
}

// Core focus is AI systems; the other categories are supporting work.
const CORE_CATEGORIES = new Set(['AI Systems', 'Edge AI', 'Computer Vision']);

export function isCoreProject(project: Project): boolean {
  return CORE_CATEGORIES.has(project.category) && project.status !== 'study';
}

export function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

/** First sentence or a clean word-boundary truncation, for short card copy. */
export function shortenText(text: string, maxLength = 170): string {
  const plain = stripInlineMarkdown(text.replace(/\s+/g, ' '));
  if (plain.length <= maxLength) return plain;
  const trimmed = plain.slice(0, maxLength);
  const cut = trimmed.lastIndexOf(' ');
  return `${trimmed.slice(0, cut > 80 ? cut : maxLength).replace(/[,;:.\s]+$/, '')}…`;
}

export function projectContext(project: Project): string {
  return shortenText(project.problem || project.description, 175);
}

export function projectProof(project: Project): string {
  const first = project.evaluation?.[0] || project.impact;
  return shortenText(first, 180);
}
