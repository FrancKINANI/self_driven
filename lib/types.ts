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
  features?: string[];
  challenges?: string[];
  learnings?: string[];
}

export interface Experience extends BaseContent {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'ai' | 'blockchain' | 'robotics' | 'tools' | 'other';
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  years?: number;
  projects?: string[];
}

export interface ContentMetadata {
  totalPosts: number;
  totalProjects: number;
  lastUpdated: string;
  categories: string[];
  tags: string[];
}

export interface SearchResult {
  type: 'blog' | 'project' | 'experience';
  item: BlogPost | Project | Experience;
  score: number;
}

export interface FilterOptions {
  category?: string;
  tags?: string[];
  dateRange?: {
    start: string;
    end: string;
  };
  featured?: boolean;
  published?: boolean;
}

export interface SortOptions {
  field: 'date' | 'title' | 'readTime';
  order: 'asc' | 'desc';
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Theme and UI types
export interface ThemeConfig {
  mode: 'light' | 'dark' | 'system';
  primaryColor: string;
  accentColor: string;
  fontFamily: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
  external?: boolean;
  children?: NavigationItem[];
}

// Analytics types
export interface AnalyticsEvent {
  event: string;
  category: string;
  label?: string;
  value?: number;
  properties?: Record<string, any>;
}

export interface PageView {
  path: string;
  title: string;
  timestamp: string;
  userAgent?: string;
  referrer?: string;
}

// Error types
export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: string;
}

// Configuration types
export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  author: {
    name: string;
    email: string;
    social: {
      github?: string;
      twitter?: string;
      linkedin?: string;
    };
  };
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
  };
  features: {
    search: boolean;
    analytics: boolean;
    comments: boolean;
    newsletter: boolean;
  };
}
