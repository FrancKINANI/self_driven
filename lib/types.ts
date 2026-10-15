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

export interface Project extends BaseContent {
  tech: string[];
  github?: string;
  repoPrivate?: boolean; // repository exists but is not publicly readable
  live?: string;
  demo?: string;
  impact: string;
  status: 'completed' | 'in-progress' | 'planned';
  category: string;
  screenshots?: string[];
  diagram?: string; // path to a standalone interactive diagram HTML (public/diagrams/)
  features?: string[];
  challenges?: string[];
  learnings?: string[];

  // ── Engineering evidence (case studies) ─────────────────────────────
  // All optional; detail page renders sections only when present.
  focus?: 'models' | 'systems' | 'deployment'; // trajectory pillar for grouping
  signature?: boolean; // flagship case study
  problem?: string; // why this system exists
  system?: string; // architecture overview (complements the diagram)
  constraints?: string[]; // what makes the problem interesting
  decisions?: ProjectDecision[]; // Decision → Why → Trade-off
  evaluation?: string[]; // measured / verifiable evidence only — never invent
  failureModes?: string[]; // what can break, and how it's handled
  limitations?: string[]; // honest limits: what's demonstrated vs experimental
}
