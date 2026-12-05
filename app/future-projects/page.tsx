import type { Metadata } from 'next';
import ContentCard from '@/components/ui/ContentCard';
import Reveal from '@/components/ui/Reveal';
import { getAllProjects } from '@/lib/content-loader';

export const metadata: Metadata = {
  title: "Future Projects",
  description: "The roadmap ahead: production agent systems, privacy infrastructure, persistent local agents, evaluation and inference cost optimization — each scoped as an engineering problem.",
};

export default async function FutureProjectsPage() {
  // Load planned (roadmap) projects only
  const projects = await getAllProjects();
  const plannedProjects = projects.filter((project) => project.status === 'planned');

  return (
    <div className="min-h-screen px-6 pb-16 pt-28">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="fade-in-up mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
            on the roadmap
          </p>
          <h1 className="fade-in-up text-4xl md:text-6xl font-extrabold tracking-tight mb-6" style={{ animationDelay: '80ms' }}>
            Ideas I'm
            <span className="text-gradient block">shaping into reality.</span>
          </h1>
          <p className="fade-in-up text-xl text-gray-400 max-w-3xl mx-auto" style={{ animationDelay: '160ms' }}>
            The next chapter of the same trajectory — production agent systems, privacy
            infrastructure, persistent local agents, honest evaluation and inference cost
            engineering. Each one states the problem before the hype.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plannedProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 90}>
              <ContentCard content={project} type="project" className="border-dashed" />
            </Reveal>
          ))}
        </div>

        {plannedProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No future projects on the roadmap yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
