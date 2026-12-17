import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllProjects } from '@/lib/content-loader';
import { SELECTED_PROJECT_SLUGS, pickBySlugs, projectContext } from '@/lib/projects';
import ProjectFeatureCard from '@/components/ui/ProjectFeatureCard';
import StatusBadge from '@/components/ui/StatusBadge';
import Icon from '@/components/ui/Icon';
import ProjectsGrid from './ProjectsGrid';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Selected AI systems work and a full archive — building, prototype and completed projects with measured evidence, plus a separate roadmap of planned ideas and reference studies.',
};

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  const selected = pickBySlugs(projects, SELECTED_PROJECT_SLUGS);
  const planned = projects.filter((project) => project.status === 'planned');
  const studies = projects.filter((project) => project.status === 'study');
  const archive = projects.filter(
    (project) => project.status !== 'planned' && project.status !== 'study'
  );

  return (
    <main id="main" className="page-shell">
      <div className="site-container">
        <header className="case-header" style={{ marginBottom: '2.5rem' }}>
          <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>
            Projects
          </p>
          <h1 className="page-title">Work, evidence, and honest states.</h1>
          <p className="lede" style={{ marginTop: '0.9rem' }}>
            A selected set of case studies first, then the full archive with simple filters. Each
            entry states what it is right now: planned, building, prototype, completed, or a
            reference study of someone else&apos;s work.
          </p>
        </header>

        <section aria-labelledby="selected-work">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="selected-work" className="section-title">
                Selected work
              </h2>
              <p className="muted" style={{ marginTop: '0.4rem', fontSize: '0.92rem' }}>
                Four projects that show the range: evaluation, retrieval with provenance, edge
                deployment, and anomaly detection on real image data.
              </p>
            </div>
          </div>
          <div className="feature-grid feature-grid-two">
            {selected.map((project) => (
              <ProjectFeatureCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section aria-labelledby="all-projects" className="section">
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="all-projects" className="section-title">
                All projects
              </h2>
              <p className="muted" style={{ marginTop: '0.4rem', fontSize: '0.92rem' }}>
                Building, prototype and completed work. Planned ideas live in the roadmap below and
                are not counted here.
              </p>
            </div>
          </div>
          <ProjectsGrid projects={archive} />
        </section>

        <section id="roadmap" aria-labelledby="roadmap-title" className="section" style={{ scrollMarginTop: '6rem' }}>
          <div className="section-head">
            <div className="section-head-copy">
              <h2 id="roadmap-title" className="section-title">
                Roadmap
              </h2>
              <p className="muted" style={{ marginTop: '0.4rem', fontSize: '0.92rem', maxWidth: '62ch' }}>
                Planned — specifications, designs or intentions only. Nothing in this list runs yet
                and none of it is presented as built.
              </p>
            </div>
          </div>

          {planned.length > 0 ? (
            <ul className="row-list" style={{ border: '1px dashed var(--line-strong)', borderRadius: '10px', padding: '0 1.15rem', background: 'var(--surface)' }}>
              {planned.map((project) => {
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
                      <p className="row-summary">{projectContext(project)}</p>
                    </div>
                    <div className="row-aside">
                      <Link href={`/projects/${slug}`} className="text-link">
                        Read the spec
                        <Icon name="arrow-right" size={14} />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="empty-state">No planned projects listed right now.</p>
          )}
        </section>

        {studies.length > 0 && (
          <section aria-labelledby="studies-title" className="section">
            <div className="section-head">
              <div className="section-head-copy">
                <h2 id="studies-title" className="section-title">
                  Reference studies
                </h2>
                <p className="muted" style={{ marginTop: '0.4rem', fontSize: '0.92rem', maxWidth: '62ch' }}>
                  Reading notes on open-source projects I studied. These are not projects I built
                  or authored.
                </p>
              </div>
            </div>
            <ul className="row-list">
              {studies.map((project) => {
                const slug = project.slug || project.id;
                return (
                  <li key={project.id} className="row-item">
                    <div className="row-main">
                      <div className="row-meta" style={{ marginTop: 0, marginBottom: '0.35rem' }}>
                        <StatusBadge project={project} />
                        <span className="meta">{project.category}</span>
                      </div>
                      <h3 className="row-title">
                        <Link href={`/projects/${slug}`}>{project.title}</Link>
                      </h3>
                      <p className="row-summary">{projectContext(project)}</p>
                    </div>
                    <div className="row-aside">
                      <Link href={`/projects/${slug}`} className="text-link">
                        Read the study
                        <Icon name="arrow-right" size={14} />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <div className="callout">
          <div>
            <p className="callout-title">The notes carry the longer story.</p>
            <p className="muted" style={{ fontSize: '0.9rem', marginTop: '0.2rem' }}>
              Protocols, failures and lab sources behind these projects.
            </p>
          </div>
          <div className="hero-links">
            <Link href="/blog" className="callout-link">
              Read the notes →
            </Link>
            <Link href="/research" className="callout-link">
              Research index →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
