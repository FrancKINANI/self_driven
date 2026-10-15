import Link from 'next/link';
import { getAllProjects } from '@/lib/content-loader';
import ContentCard from '@/components/ui/ContentCard';
import Reveal from '@/components/ui/Reveal';

export default async function FeaturedProjects() {
  const allProjects = await getAllProjects();
  const featured = allProjects
    .filter((project) => project.featured && project.status !== 'planned')
    .slice(0, 3);

  return (
    <section id="featured" className="relative scroll-mt-24 bg-white/[0.02] border-y border-white/5 py-24 px-6">
      <div className="container mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <p className="mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
              what I've shipped
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Real projects,
              <span className="text-gradient block">real commit history.</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mt-6">
              Where a repository is public, open it and read the code. Where it stays private, the
              case study carries the evidence: problem, constraints, decisions, evaluation. No mockups,
              no placeholders.
            </p>
          </div>
        </Reveal>

        {featured.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((project, index) => (
              <Reveal key={project.id} delay={index * 100}>
                <ContentCard content={project} type="project" featured={true} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">Featured projects coming soon.</p>
          </div>
        )}

        <Reveal delay={120}>
          <div className="text-center mt-14">
            <Link
              href="/projects"
              className="group btn-glow inline-flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:-translate-y-0.5"
            >
              View all projects
              <i className="ri-arrow-right-line transition-transform duration-300 group-hover:translate-x-1"></i>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
