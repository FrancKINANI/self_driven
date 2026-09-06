import type { Metadata } from 'next';
import ContentCard from '@/components/ui/ContentCard';
import Reveal from '@/components/ui/Reveal';
import { getAllProjects } from '@/lib/content-loader';

export const metadata: Metadata = {
  title: "Projects",
  description: "Engineering evidence from models to production: edge AI for satellite vessel detection, local RAG systems, multi-agent workspaces, and reproducible agent tooling.",
};

const FOCUS_ORDER = ['models', 'systems', 'deployment'];

const FOCUS_META: Record<string, { label: string; icon: string; blurb: string }> = {
  models: {
    label: 'Models',
    icon: 'ri-brain-line',
    blurb: 'Understanding and evaluating the model itself — local LLMs, RAG, computer vision.',
  },
  systems: {
    label: 'Systems',
    icon: 'ri-stack-line',
    blurb: 'The engineering around the model — agents, orchestration, trust boundaries.',
  },
  deployment: {
    label: 'Deployment',
    icon: 'ri-rocket-line',
    blurb: 'Getting models onto real hardware — edge AI, quantization, constrained environments.',
  },
};

export default async function ProjectsPage() {
  // Load real (completed/in-progress) projects only
  const projects = await getAllProjects();
  const activeProjects = projects.filter((project) => project.status !== 'planned');

  const grouped = FOCUS_ORDER.map((focus) => ({
    focus,
    meta: FOCUS_META[focus],
    items: activeProjects.filter((p) => p.focus === focus),
  })).filter((group) => group.items.length > 0);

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
            Every project is engineering evidence along one trajectory — from understanding a model,
            to building the system around it, to shipping it on constrained hardware.
          </p>
        </div>

        {/* Trajectory strip */}
        <div className="fade-in-up mx-auto mb-16 max-w-3xl">
          <div className="flex items-center justify-center gap-2 md:gap-3 text-xs md:text-sm font-maple uppercase tracking-widest text-gray-500">
            {['Models', 'Systems', 'Deployment', 'Production'].map((step, i, arr) => (
              <span key={step} className="flex items-center gap-2 md:gap-3">
                <span className={i === arr.length - 1 ? 'text-orange-400' : ''}>{step}</span>
                {i < arr.length - 1 && <i className="ri-arrow-right-line text-orange-400/70"></i>}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-16">
          {grouped.map((group) => (
            <section key={group.focus}>
              <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-2">
                <div className="flex items-center gap-3">
                  <i className={`${group.meta.icon} text-2xl text-orange-400`}></i>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{group.meta.label}</h2>
                </div>
                <p className="text-sm text-gray-500 max-w-xl">{group.meta.blurb}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {group.items.map((project, index) => (
                  <Reveal key={project.id} delay={(index % 3) * 90}>
                    <ContentCard content={project} type="project" />
                  </Reveal>
                ))}
              </div>
            </section>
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
