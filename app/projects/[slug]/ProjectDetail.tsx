import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllProjects, getBlogPost, getProject } from '@/lib/content-loader';
import { assetSrc } from '@/lib/base-path';
import { projectJsonLd, serializeJsonLd } from '@/lib/structured-data';
import { getProjectStatus, shortenText, stripInlineMarkdown } from '@/lib/projects';
import type { Project } from '@/lib/types';
import SafeImage from '@/components/ui/SafeImage';
import StatusBadge from '@/components/ui/StatusBadge';
import Icon from '@/components/ui/Icon';

interface ProjectDetailProps {
  slug: string;
}

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function JsonLd({ project }: { project: Project }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(projectJsonLd(project)) }}
    />
  );
}

/** Rank other projects by shared tags/tech. Build-time only. */
function relatedProjects(current: Project, all: Project[], limit = 3): Project[] {
  const currentSlug = current.slug || current.id;
  const mine = new Set([...(current.tags || []), ...(current.tech || [])]);

  return all
    .filter((p) => (p.slug || p.id) !== currentSlug && p.status !== 'planned')
    .map((p) => {
      const theirs = [...(p.tags || []), ...(p.tech || [])];
      const shared = theirs.filter((term) => mine.has(term)).length;
      return { project: p, shared };
    })
    .filter((entry) => entry.shared > 0)
    .sort(
      (a, b) =>
        b.shared - a.shared ||
        new Date(b.project.date).getTime() - new Date(a.project.date).getTime()
    )
    .slice(0, limit)
    .map((entry) => entry.project);
}

function DetailSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="detail-section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="plain-list">
      {items.map((item, index) => (
        <li key={index}>
          <span className="marker" aria-hidden="true">
            —
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetail({ slug }: ProjectDetailProps) {
  const [project, allProjects] = await Promise.all([getProject(slug), getAllProjects()]);

  if (!project) {
    notFound();
  }

  const related = relatedProjects(project, allProjects);
  const linkedPost = project.blog ? await getBlogPost(project.blog) : null;
  const status = getProjectStatus(project);
  const isPlanned = project.status === 'planned';
  const isStudy = project.status === 'study';

  const evidence = project.evaluation?.length
    ? project.evaluation.slice(0, 3)
    : [project.impact].filter(Boolean);
  const evidenceLabel = project.evaluation?.length ? 'Evidence' : 'Outcome';
  const built = project.description;
  const problem = project.problem || project.description;

  return (
    <>
      <JsonLd project={project} />
      <main id="main" className="page-shell">
        <div className="site-container">
          <Link href="/projects" className="back-link" style={{ marginBottom: '1.75rem' }}>
            <Icon name="arrow-left" size={14} />
            Projects
          </Link>

          <article>
            <header className="case-header">
              <div className="case-meta" style={{ marginTop: 0 }}>
                <StatusBadge project={project} />
                <span className="meta">{project.category}</span>
                <span className="meta">
                  <span className="meta-sep">·</span>
                  {formatDate(project.date)}
                </span>
                {project.repoPrivate && (
                  <span className="meta inline-flex items-center gap-1">
                    <Icon name="lock" size={12} />
                    Private repository
                  </span>
                )}
              </div>

              <h1 className="case-title">{project.title}</h1>
              <p className="case-lede">{project.description}</p>

              <div className="case-actions" style={{ marginTop: '1.35rem' }}>
                {project.github && !project.repoPrivate && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <Icon name="github" size={16} />
                    View source code
                    <Icon name="arrow-up-right" size={14} />
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Live deployment
                    <Icon name="arrow-up-right" size={14} />
                  </a>
                )}
                {project.demo && project.demo !== project.live && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Demo
                    <Icon name="arrow-up-right" size={14} />
                  </a>
                )}
                {linkedPost && (
                  <Link
                    href={`/blog/${linkedPost.slug || linkedPost.id}`}
                    className="btn btn-secondary"
                  >
                    Read the field note
                    <Icon name="arrow-right" size={14} />
                  </Link>
                )}
              </div>
            </header>

            {/* Level 1 — at a glance */}
            <section className="glance" aria-label="At a glance">
              <div className="glance-block">
                <h2 className="glance-label">Problem</h2>
                <p className="glance-text">{problem}</p>
              </div>
              <div className="glance-block">
                <h2 className="glance-label">What was built</h2>
                <p className="glance-text">{built}</p>
              </div>
              <div className="glance-block">
                <h2 className="glance-label">Real state</h2>
                <p className="glance-text">
                  <strong>{status.label}</strong> — {status.description}.
                  {isPlanned && ' Nothing here is built or running yet.'}
                  {isStudy && ' These are notes on a third-party project, not my own build.'}
                </p>
              </div>
              <div className="glance-block">
                <h2 className="glance-label">{evidenceLabel}</h2>
                <ul className="evidence-list">
                  {evidence.map((item, index) => (
                    <li key={index}>
                      <span className="evidence-mark" aria-hidden="true">
                        ✓
                      </span>
                      <span>{shortenText(item, 210)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {project.tech?.length > 0 && (
                <div className="glance-block glance-wide">
                  <h2 className="glance-label">Stack</h2>
                  <div className="tag-list">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Level 2 — details */}
            <div className="case-layout">
              {(project.system ||
                project.diagram ||
                (project.constraints && project.constraints.length > 0)) && (
                <DetailSection id="architecture" title={isPlanned ? 'Intended design' : 'Architecture'}>
                  {project.system && (
                    <div className="detail-copy" style={{ marginBottom: project.diagram ? '0.5rem' : 0 }}>
                      <p>{project.system}</p>
                    </div>
                  )}

                  {project.diagram && (
                    <div className="figure-list">
                      <figure style={{ margin: 0 }}>
                        <div className="diagram-frame">
                          <iframe
                            src={`${assetSrc(project.diagram)}?embed=1&theme=light`}
                            title={`${project.title} — interactive architecture diagram`}
                            loading="lazy"
                          />
                        </div>
                        <figcaption className="meta" style={{ marginTop: '0.5rem' }}>
                          Interactive architecture diagram.{' '}
                          <a
                            href={`${assetSrc(project.diagram)}?present=1&theme=light`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="prose-link"
                          >
                            Open full-screen
                          </a>
                        </figcaption>
                      </figure>
                    </div>
                  )}

                  {project.image && (
                    <div className="figure-list">
                      <figure style={{ margin: 0 }}>
                        <div className="figure-card">
                          <SafeImage
                            src={project.image}
                            alt={`Conceptual cover illustration for ${project.title} — generated art, not a product screenshot`}
                          />
                        </div>
                        <figcaption className="meta" style={{ marginTop: '0.5rem' }}>
                          Cover illustration — generated concept art, not a screenshot of the system.
                        </figcaption>
                      </figure>
                    </div>
                  )}

                  {project.screenshots && project.screenshots.length > 0 && (
                    <div className="figure-list">
                      {project.screenshots.map((screenshot, index) => (
                        <figure key={screenshot} style={{ margin: 0 }}>
                          <div className="figure-card">
                            <SafeImage
                              src={screenshot}
                              alt={`${project.title} screenshot ${index + 1}`}
                            />
                          </div>
                          <figcaption className="figure-caption">
                            {project.title} — screenshot {index + 1}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}

                  {project.constraints && project.constraints.length > 0 && (
                    <div style={{ marginTop: '1.5rem' }}>
                      <h3 className="subsection-title" style={{ marginBottom: '0.7rem' }}>
                        Constraints
                      </h3>
                      <PlainList items={project.constraints} />
                    </div>
                  )}
                </DetailSection>
              )}

              {project.decisions && project.decisions.length > 0 && (
                <DetailSection id="decisions" title="Decisions & trade-offs">
                  <div className="decision-list">
                    {project.decisions.map((item, index) => (
                      <div key={index} className="decision">
                        <p className="decision-title">{item.decision}</p>
                        <p className="decision-row">
                          <span className="decision-label">Why · </span>
                          {item.why}
                        </p>
                        <p className="decision-row">
                          <span className="decision-label">Trade-off · </span>
                          {item.tradeOff}
                        </p>
                      </div>
                    ))}
                  </div>
                </DetailSection>
              )}

              {project.features && project.features.length > 0 && (
                <DetailSection id="features" title={isPlanned ? 'Planned capabilities' : 'What it does'}>
                  <PlainList items={project.features} />
                </DetailSection>
              )}

              {project.evaluation && project.evaluation.length > 0 && (
                <DetailSection id="evaluation" title="Evaluation & evidence">
                  <ul className="plain-list">
                    {project.evaluation.map((item, index) => (
                      <li key={index}>
                        <span className="marker marker-ok" aria-hidden="true">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="meta" style={{ marginTop: '0.85rem' }}>
                    Measured results only. Protocols and caveats are in the linked{' '}
                    {linkedPost ? 'field note' : 'project notes'}.
                  </p>
                </DetailSection>
              )}

              {project.failureModes && project.failureModes.length > 0 && (
                <DetailSection id="failure-modes" title="Failure modes">
                  <ul className="plain-list">
                    {project.failureModes.map((item, index) => (
                      <li key={index}>
                        <span className="marker marker-warn" aria-hidden="true">
                          !
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </DetailSection>
              )}

              {project.limitations && project.limitations.length > 0 && (
                <DetailSection id="limitations" title="Known limitations">
                  <ul className="plain-list">
                    {project.limitations.map((item, index) => (
                      <li key={index}>
                        <span className="marker marker-muted" aria-hidden="true">
                          ~
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </DetailSection>
              )}

              {project.challenges && project.challenges.length > 0 && (
                <DetailSection id="challenges" title="Challenges">
                  <PlainList items={project.challenges} />
                </DetailSection>
              )}

              {project.learnings && project.learnings.length > 0 && (
                <DetailSection id="learnings" title="What I learned">
                  <PlainList items={project.learnings} />
                </DetailSection>
              )}
            </div>

            {project.tags && project.tags.length > 0 && (
              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--line)' }}>
                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {stripInlineMarkdown(tag)}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {related.length > 0 && (
              <section className="detail-section" aria-labelledby="related-title">
                <h2 id="related-title">Related projects</h2>
                <div className="related-grid">
                  {related.map((p) => {
                    const relatedSlug = p.slug || p.id;
                    return (
                      <Link
                        key={p.id}
                        href={`/projects/${relatedSlug}`}
                        className="related-card"
                      >
                        <StatusBadge project={p} />
                        <span className="related-title">{p.title}</span>
                        <span className="muted" style={{ fontSize: '0.85rem' }}>
                          {shortenText(p.problem || p.description, 110)}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            <div style={{ marginTop: '2.5rem' }}>
              <Link href="/projects" className="btn btn-secondary">
                <Icon name="arrow-left" size={15} />
                All projects &amp; roadmap
              </Link>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
