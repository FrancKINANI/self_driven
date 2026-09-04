import type { Metadata } from 'next';
import ContentCard from '@/components/ui/ContentCard';
import Reveal from '@/components/ui/Reveal';
import { getAllProjects } from '@/lib/content-loader';

export const metadata: Metadata = {
  title: "Projects",
  description: "Real projects I have built: edge AI for satellite vessel detection, local RAG systems, AI agent workspaces, and ROS robot simulations.",
};

export default async function ProjectsPage() {
  // Load real (completed/in-progress) projects only
  const projects = await getAllProjects();
  const activeProjects = projects.filter((project) => project.status !== 'planned');

  return (
    <div className="min-h-screen px-6 pb-16 pt-28">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <p className="fade-in-up mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
            shipped & shipping
          </p>
          <h1 className="fade-in-up text-4xl md:text-6xl font-extrabold tracking-tight mb-6" style={{ animationDelay: '80ms' }}>
            Projects with
            <span className="text-gradient block">real commit history.</span>
          </h1>
          <p className="fade-in-up text-xl text-gray-400 max-w-3xl mx-auto" style={{ animationDelay: '160ms' }}>
            AI, edge intelligence, and robotics — each one a deep dive into a genuinely hard problem.
            Open any card and the code is right there on GitHub.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 90}>
              <ContentCard content={project} type="project" />
            </Reveal>
          ))}
        </div>

        {projects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No projects found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
