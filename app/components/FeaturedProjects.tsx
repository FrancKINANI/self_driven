import Link from 'next/link';
import { getAllProjects } from '@/lib/content-loader';
import { HOME_PROJECT_SLUGS, pickBySlugs, projectContext } from '@/lib/projects';
import ProjectFeatureCard from '@/components/ui/ProjectFeatureCard';
import StatusBadge from '@/components/ui/StatusBadge';
import Icon from '@/components/ui/Icon';

export default async function FeaturedProjects() {
  const allProjects = await getAllProjects();
  const selected = pickBySlugs(allProjects, HOME_PROJECT_SLUGS).slice(0, 3);
  const recent = allProjects
    .filter(
      (project) =>
        project.status !== 'planned' &&
        project.status !== 'study' &&
        !HOME_PROJECT_SLUGS.includes(project.slug || project.id)
    )
    .slice(0, 3);

  return (
    <section id="work" className="section">
      <div className="site-container">
        <div className="section-head">
          <div className="section-head-copy">
            <p className="eyebrow" style={{ marginBottom: '0.5rem' }}>
              Selected work
            </p>
            <h2 className="section-title">Three projects, three layers of the stack.</h2>
            <p className="lede" style={{ marginTop: '0.75rem', fontSize: '1.02rem' }}>
              A retrieval system, a sourced knowledge engine, and an edge computer-vision pipeline.
              States and numbers below come from each case study — not from a pitch deck.
            </p>
          </div>
          <Link href="/projects" className="text-link">
            All projects &amp; roadmap
            <Icon name="arrow-right" size={14} />
          </Link>
        </div>

        {selected.length > 0 ? (
          <div className="feature-grid">
            {selected.map((project) => (
              <ProjectFeatureCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <p className="empty-state">Selected projects are being updated.</p>
        )}

        {recent.length > 0 && (
          <div style={{ marginTop: '3rem' }}>
            <div className="section-head" style={{ marginBottom: '0.5rem' }}>
              <div className="section-head-copy">
                <h3 className="subsection-title">Recently added</h3>
                <p className="muted" style={{ marginTop: '0.3rem', fontSize: '0.92rem' }}>
                  Newest work in the archive — beyond the three selected case studies.
                </p>
              </div>
            </div>
            <ul className="row-list">
              {recent.map((project) => {
                const slug = project.slug || project.id;
                return (
                  <li key={project.id} className="row-item">
                    <div className="row-main">
                      <div className="row-meta" style={{ marginTop: 0, marginBottom: '0.35rem' }}>
                        <StatusBadge project={project} />
                        <span className="meta">{project.category}</span>
                      </div>
                      <h4 className="row-title">
                        <Link href={`/projects/${slug}`}>{project.title}</Link>
                      </h4>
                      <p className="row-summary">{projectContext(project)}</p>
                    </div>
                    <div className="row-aside">
                      <Link href={`/projects/${slug}`} className="text-link">
                        Case study
                        <Icon name="arrow-right" size={14} />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
