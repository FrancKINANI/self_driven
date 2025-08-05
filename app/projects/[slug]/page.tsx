import ProjectDetail from './ProjectDetail';
import fs from 'fs';
import path from 'path';

export async function generateStaticParams() {
  const projectsDir = path.join(process.cwd(), 'content/projects');
  const files = fs.readdirSync(projectsDir);
  
  return files
    .filter((file) => file.endsWith('.json'))
    .map((file) => ({
      slug: file.replace(/\.json$/, ''),
    }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  return <ProjectDetail slug={params.slug} />;
}
