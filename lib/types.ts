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

export interface Project extends BaseContent {
  tech: string[];
  github?: string;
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
}