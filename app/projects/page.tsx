import type { Metadata } from 'next';
import { getAllProjects } from '@/lib/content-loader';
import ProjectsGrid from './ProjectsGrid';

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Engineering evidence along one trajectory — from understanding a model, to building the system around it, to shipping it on constrained hardware.",
};

export default async function ProjectsPage() {
  // Loaded at build time; the client grid filters this list in place.
  const projects = await getAllProjects();

  return (
    <div className="min-h-screen px-6 pb-16 pt-28">
      <div className="container mx-auto">
        <div className="mb-14 text-center">
          <p className="fade-in-up mb-3 font-maple text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
            shipped &amp; shipping
          </p>
          <h1
            className="fade-in-up mb-6 text-4xl font-extrabold tracking-tight md:text-6xl"
            style={{ animationDelay: '80ms' }}
          >
            Projects with
            <span className="text-gradient block">real commit history.</span>
          </h1>
          <p
            className="fade-in-up mx-auto max-w-3xl text-xl text-gray-400"
            style={{ animationDelay: '160ms' }}
          >
            Every project is engineering evidence along one trajectory — from understanding a
            model, to building the system around it, to shipping it on constrained hardware.
          </p>
        </div>

        {/* Trajectory strip */}
        <div className="fade-in-up mx-auto mb-12 max-w-3xl">
          <div className="flex items-center justify-center gap-2 font-maple text-xs uppercase tracking-widest text-gray-500 md:gap-3 md:text-sm">
            {['Models', 'Systems', 'Deployment', 'Production'].map((step, i, arr) => (
              <span key={step} className="flex items-center gap-2 md:gap-3">
                <span className={i === arr.length - 1 ? 'text-orange-400' : ''}>{step}</span>
                {i < arr.length - 1 && <i className="ri-arrow-right-line text-orange-400/70"></i>}
              </span>
            ))}
          </div>
        </div>

        <ProjectsGrid projects={projects} />
      </div>
    </div>
  );
}
