import ContentCard from '@/components/ui/ContentCard';
import { getAllProjects } from '@/lib/content-loader';

export default async function ProjectsPage() {
  // Load all projects from JSON files
  const projects = await getAllProjects();

  return (
    <div className="pt-24 pb-16 px-6 bg-gray-900 min-h-screen">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Projects</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A collection of projects spanning AI, robotics, blockchain, and more. 
            Each represents a deep dive into complex technical challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ContentCard
              key={project.id}
              content={project}
              type="projects"
            />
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
