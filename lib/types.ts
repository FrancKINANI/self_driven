// Content type definitions for the portfolio
export interface BaseContent {
  id: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  featured?: boolean;
  published?: boolean;
  author?: string;
  readTime?: string;
  image?: string;
  slug?: string;
}

export interface BlogPost extends BaseContent {
  content: string;
  excerpt?: string;
  category: string;
  project?: string; // related project slug
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
}

/** Engineering-evidence decision record: Decision → Why → Trade-off */
export interface ProjectDecision {
  decision: string;
  why: string;
  tradeOff: string;
}

/**
 * Honest build states:
 * - planned: intent, specification or design only — nothing executable yet
 * - building: under active development
 * - prototype: working prototype, not production
 * - completed: finished project, course or artefact
 * - study: reference reading of someone else's project (not authorship)
 */
export type ProjectStatus = 'planned' | 'building' | 'prototype' | 'completed' | 'study';

export type ProjectFocus = 'models' | 'systems' | 'deployment';

export interface Project extends BaseContent {
  tech: string[];
  github?: string;
  repoPrivate?: boolean; // repository exists but is not publicly readable
  live?: string;
  demo?: string;
  impact: string;
  status: ProjectStatus;
  category: string;
  focus?: ProjectFocus;
  signature?: boolean; // flagship case study
  blog?: string; // linked field note slug
  screenshots?: string[];
  diagram?: string; // path to a standalone interactive diagram HTML (public/diagrams/)
  features?: string[];
  challenges?: string[];
  learnings?: string[];

  // ── Engineering evidence (case studies) ─────────────────────────────
  // All optional; detail page renders sections only when present.
  problem?: string; // why this system exists
  system?: string; // architecture overview (complements the diagram)
  constraints?: string[]; // what makes the problem interesting
  decisions?: ProjectDecision[]; // Decision → Why → Trade-off
  evaluation?: string[]; // measured / verifiable evidence only — never invent
  failureModes?: string[]; // what can break, and how it's handled
  limitations?: string[]; // honest limits: what's demonstrated vs experimental
}
