import Link from 'next/link';
import { getAllProjects } from '@/lib/content-loader';
import { HOME_PROJECT_SLUGS, pickBySlugs } from '@/lib/projects';
import ProjectFeatureCard from '@/components/ui/ProjectFeatureCard';
import Icon from '@/components/ui/Icon';

export default async function FeaturedProjects() {
  const allProjects = await getAllProjects();
  const selected = pickBySlugs(allProjects, HOME_PROJECT_SLUGS).slice(0, 3);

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
      </div>
    </section>
  );
}
