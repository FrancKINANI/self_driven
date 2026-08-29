import { getAllProjects } from '@/lib/content-loader';
import ProjectDetail from './ProjectDetail';

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({ slug: project.slug || project.id }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  return <ProjectDetail slug={params.slug} />;
}
