import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllProjects, getProject } from '@/lib/content-loader';
import { assetSrc } from '@/lib/base-path';
import { absoluteUrl } from '@/lib/site';
import type { Project } from '@/lib/types';
import SafeImage from '@/components/ui/SafeImage';
import ContentCard from '@/components/ui/ContentCard';

interface ProjectDetailProps {
  slug: string;
}

const STATUS_STYLES: Record<string, { dot: string; text: string; label: string }> = {
  completed: { dot: 'bg-emerald-400', text: 'text-emerald-400', label: 'shipped' },
  'in-progress': { dot: 'bg-amber-400', text: 'text-amber-400', label: 'building' },
  planned: { dot: 'bg-sky-400', text: 'text-sky-400', label: 'planned' },
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold text-orange-400 mb-4 flex items-center gap-2">
      <span className="font-maple text-base text-orange-400/50">{'//'}</span>
      {children}
    </h2>
  );
}

function ProjectJsonLd({ project }: { project: Project }) {
  const slug = project.slug || project.id;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.description,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Cross-platform',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    author: {
      '@type': 'Person',
      name: 'Julius',
      url: 'https://franckinani.github.io/self_driven/',
    },
    datePublished: project.date,
    dateModified: project.date,
    keywords: (project.tags || []).join(', '),
    url: absoluteUrl(`/projects/${slug}/`),
    ...(project.github ? { codeRepository: project.github } : {}),
    ...(project.image ? { image: absoluteUrl(project.image) } : {}),
    ...(project.features?.length ? { featureList: project.features } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/**
 * Rank other projects by how many tags + technologies they share with this one.
 * Pure build-time computation over the already-loaded project list.
 */
function relatedProjects(current: Project, all: Project[], limit = 3): Project[] {
  const currentSlug = current.slug || current.id;
  const mine = new Set([...(current.tags || []), ...(current.tech || [])]);

  return all
    .filter((p) => (p.slug || p.id) !== currentSlug)
    .map((p) => {
      const theirs = [...(p.tags || []), ...(p.tech || [])];
      const shared = theirs.filter((term) => mine.has(term)).length;
      return { project: p, shared };
    })
    .filter((entry) => entry.shared > 0)
    .sort((a, b) => b.shared - a.shared || new Date(b.project.date).getTime() - new Date(a.project.date).getTime())
    .slice(0, limit)
    .map((entry) => entry.project);
}

export default async function ProjectDetail({ slug }: ProjectDetailProps) {
  // Load the project from JSON file (server-side at build time)
  const [project, allProjects] = await Promise.all([getProject(slug), getAllProjects()]);

  if (!project) {
    notFound();
  }

  const related = relatedProjects(project, allProjects);

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const status = project.status ? STATUS_STYLES[project.status] : null;

  return (
    <>
      <ProjectJsonLd project={project} />
      <div className="min-h-screen px-6 pt-28 pb-16">
        <div className="container mx-auto max-w-4xl">
          {/* Back Navigation */}
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center text-orange-400 hover:text-orange-300 transition-colors cursor-pointer mb-6"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Projects
            </Link>
          </div>

          <article>
            {/* Hero Image */}
            {project.image && (
              <div className="h-64 md:h-80 overflow-hidden rounded-2xl mb-8 relative">
                <SafeImage
                  src={project.image}
                  alt={project.title}
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                />
              </div>
            )}

            {/* Header */}
            <header className="mb-8">
              <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-400">
                <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full">
                  {project.category}
                </span>
                <span>{formatDate(project.date)}</span>
                {status && (
                  <span className={`flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-maple text-[10px] uppercase tracking-widest ${status.text}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                    {status.label}
                  </span>
                )}
                {project.signature && (
                  <span className="flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-orange-500/10 px-3 py-1 font-maple text-[10px] uppercase tracking-widest text-orange-300">
                    ★ case study
                  </span>
                )}
                {project.repoPrivate && (
                  <span
                    className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-maple text-[10px] uppercase tracking-widest text-gray-400"
                    title="The repository exists but is not publicly readable"
                  >
                    <i className="ri-lock-line"></i>
                    private repo
                  </span>
                )}
              </div>
            
              <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight text-white">
                {project.title}
              </h1>
            
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Impact */}
              {project.impact && (
                <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4 mb-6">
                  <h3 className="text-orange-400 font-semibold mb-2">Impact</h3>
                  <p className="text-gray-300">{project.impact}</p>
                </div>
              )}
            </header>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 mb-8">
              {project.github && (
                <a 
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={project.repoPrivate ? 'Private GitHub repository (access required)' : 'View code on GitHub'}
                  title={project.repoPrivate ? 'Private repository — access required' : undefined}
                  className="flex items-center px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                  </svg>
                  {project.repoPrivate ? 'Private Repository' : 'View Code'}
                </a>
              )}

              {project.live && (
                <a 
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Live Demo
                </a>
              )}

              {project.demo && project.demo !== project.live && (
                <a 
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h8m-9-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Demo
                </a>
              )}
            </div>

            {/* Problem — why this system exists */}
            {project.problem && (
              <section className="mb-10">
                <SectionHeading>Problem</SectionHeading>
                <p className="text-gray-300 leading-relaxed border-l-2 border-orange-500/30 pl-5">
                  {project.problem}
                </p>
              </section>
            )}

            {/* Interactive architecture diagram — opens full-screen present mode */}
            {project.diagram && (
              <section className="mb-10">
                <h2 className="mb-4 text-2xl font-bold text-orange-400">System Architecture</h2>
                <a
                  href={`${assetSrc(project.diagram)}?present=1`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 transition-colors hover:border-orange-400/40 hover:bg-orange-500/5"
                >
                  <span className="flex items-center gap-3 font-maple text-sm text-gray-300 transition-colors group-hover:text-orange-300">
                    <span className="text-orange-400">$</span>
                    visualize --architecture
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 font-maple text-[11px] font-semibold uppercase tracking-widest text-gray-500 transition-colors group-hover:text-orange-300">
                    open interactive diagram
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </span>
                </a>
              </section>
            )}

            {/* System — architecture overview in words */}
            {project.system && (
              <section className="mb-10">
                <SectionHeading>System</SectionHeading>
                <p className="text-gray-300 leading-relaxed">{project.system}</p>
              </section>
            )}

            {/* Constraints — what makes the problem interesting */}
            {project.constraints && project.constraints.length > 0 && (
              <section className="mb-10">
                <SectionHeading>Constraints</SectionHeading>
                <div className="space-y-3">
                  {project.constraints.map((constraint, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 font-maple text-sm text-amber-400">△</span>
                      <span className="text-gray-300 leading-relaxed">{constraint}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Tech Stack */}
            {project.tech && project.tech.length > 0 && (
              <div className="mb-10">
                <SectionHeading>Technology Stack</SectionHeading>
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech, index) => (
                    <span 
                      key={index} 
                      className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Key Decisions & Trade-offs */}
            {project.decisions && project.decisions.length > 0 && (
              <section className="mb-10">
                <SectionHeading>Key Decisions & Trade-offs</SectionHeading>
                <div className="space-y-4">
                  {project.decisions.map((item, index) => (
                    <div key={index} className="rounded-lg border border-white/5 bg-white/[0.02] p-5">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex-shrink-0 font-maple text-sm text-orange-400">→</span>
                        <div>
                          <p className="font-semibold text-white">{item.decision}</p>
                          <p className="mt-1.5 text-sm leading-relaxed text-gray-300">
                            <span className="font-maple text-xs uppercase tracking-wider text-gray-500">why · </span>
                            {item.why}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-gray-400">
                            <span className="font-maple text-xs uppercase tracking-wider text-gray-500">trade-off · </span>
                            {item.tradeOff}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Features — what the system does */}
            {project.features && project.features.length > 0 && (
              <div className="mb-10">
                <SectionHeading>What It Does</SectionHeading>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-lg border border-white/5 bg-white/[0.02]">
                      <span className="mt-0.5 flex-shrink-0 font-maple text-sm text-emerald-400">✓</span>
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Evaluation / Evidence — measured, verifiable facts only */}
            {project.evaluation && project.evaluation.length > 0 && (
              <section className="mb-10">
                <SectionHeading>Evaluation & Evidence</SectionHeading>
                <div className="space-y-3">
                  {project.evaluation.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 font-maple text-sm text-emerald-400">✓</span>
                      <span className="text-gray-300 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 font-maple text-[11px] uppercase tracking-widest text-gray-500">
                  measured results only — details in the linked field notes
                </p>
              </section>
            )}

            {/* Failure Modes — documented, not hidden */}
            {project.failureModes && project.failureModes.length > 0 && (
              <section className="mb-10">
                <SectionHeading>Failure Modes</SectionHeading>
                <div className="space-y-3">
                  {project.failureModes.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 font-maple text-sm text-rose-400">!</span>
                      <span className="text-gray-300 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Known Limitations — honesty is a feature */}
            {project.limitations && project.limitations.length > 0 && (
              <section className="mb-10">
                <SectionHeading>Known Limitations</SectionHeading>
                <div className="rounded-lg border border-white/5 bg-white/[0.02] p-5 space-y-3">
                  {project.limitations.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <span className="mt-0.5 flex-shrink-0 font-maple text-sm text-gray-500">~</span>
                      <span className="text-gray-400 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Challenges (legacy field, kept for projects not yet upgraded) */}
            {project.challenges && project.challenges.length > 0 && (
              <div className="mb-10">
                <SectionHeading>Challenges Overcome</SectionHeading>
                <div className="space-y-4">
                  {project.challenges.map((challenge, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-lg border border-white/5 bg-white/[0.02]">
                      <span className="mt-0.5 flex-shrink-0 font-maple text-sm text-rose-400">!</span>
                      <span className="text-gray-300">{challenge}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Learnings (legacy field, kept for projects not yet upgraded) */}
            {project.learnings && project.learnings.length > 0 && (
              <div className="mb-10">
                <SectionHeading>Key Learnings</SectionHeading>
                <div className="space-y-4">
                  {project.learnings.map((learning, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-lg border border-white/5 bg-white/[0.02]">
                      <span className="mt-0.5 flex-shrink-0 font-maple text-sm text-sky-400">~</span>
                      <span className="text-gray-300">{learning}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {project.tags && project.tags.length > 0 && (
              <div className="mb-8">
                <SectionHeading>Tags</SectionHeading>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-orange-500/10 text-orange-400 text-sm rounded-full border border-orange-500/20"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Screenshots */}
            {project.screenshots && project.screenshots.length > 0 && (
              <div className="mb-8">
                <SectionHeading>Screenshots</SectionHeading>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.screenshots.map((screenshot, index) => (
                    <div key={index} className="relative h-48 rounded-lg overflow-hidden bg-gray-800">
                      <SafeImage
                        src={screenshot}
                        alt={`${project.title} screenshot ${index + 1}`}
                        className="object-cover hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related projects — ranked by shared tags/tech */}
            {related.length > 0 && (
              <section className="mt-12 border-t border-white/5 pt-10">
                <SectionHeading>Related Projects</SectionHeading>
                <div className="grid gap-6 md:grid-cols-3">
                  {related.map((p) => (
                    <ContentCard key={p.id} content={p} type="project" />
                  ))}
                </div>
              </section>
            )}
          </article>
        </div>
      </div>
    </>
  );
}