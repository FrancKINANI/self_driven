import type { BlogPost, Project, ProjectStatus } from './types';
import { absoluteUrl, SITE_URL } from './site';

const PERSON = {
  '@type': 'Person',
  name: 'Julius',
  alternateName: 'FrancKINANI',
  url: `${SITE_URL}/`,
  sameAs: ['https://github.com/FrancKINANI'],
};

const STATUS_LABEL: Record<ProjectStatus, string> = {
  planned: 'Planned',
  building: 'Building',
  prototype: 'Prototype',
  completed: 'Completed',
  study: 'Reference study',
};

const COURSE_SLUGS = new Set(['securite-systemes-ia', 'big-data-architecture-tps']);

/**
 * Describe each entry for what it actually is: a course is a Course, a study
 * of someone else's repository is an Article, a planned idea is a CreativeWork,
 * and only code projects become SoftwareSourceCode.
 */
/** Serialize JSON-LD safely for embedding in an HTML <script> tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

export function projectJsonLd(project: Project) {
  const slug = project.slug || project.id;
  const isStudy = project.status === 'study' || project.category === 'Open Source Study';
  const isCourse = project.category === 'Education' || COURSE_SLUGS.has(slug) || /\bCourse\b/i.test(project.title);

  const base: Record<string, unknown> = {
    '@context': 'https://schema.org',
    name: project.title,
    description: project.description,
    url: absoluteUrl(`/projects/${slug}/`),
    author: PERSON,
    datePublished: project.date,
    dateModified: project.date,
    keywords: (project.tags || []).join(', '),
    creativeWorkStatus: STATUS_LABEL[project.status] ?? 'Planned',
    ...(project.image ? { image: absoluteUrl(project.image) } : {}),
  };

  if (isStudy) {
    return {
      ...base,
      '@type': 'Article',
      ...(project.github ? { isBasedOn: project.github } : {}),
    };
  }

  if (isCourse) {
    return { ...base, '@type': 'Course' };
  }

  if (project.status === 'planned') {
    return { ...base, '@type': 'CreativeWork' };
  }

  if (project.github) {
    return {
      ...base,
      '@type': 'SoftwareSourceCode',
      codeRepository: project.github,
    };
  }

  return { ...base, '@type': 'CreativeWork' };
}

export function blogPostingJsonLd(post: BlogPost) {
  const slug = post.slug || post.id;
  const url = absoluteUrl(`/blog/${slug}/`);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: 'en',
    articleSection: post.category,
    keywords: (post.tags || []).join(', '),
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    author: PERSON,
    publisher: PERSON,
    ...(post.image ? { image: absoluteUrl(post.image) } : {}),
  };
}
