import fs from 'fs';
import path from 'path';

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  impact: string;
};

const PROJECTS_DIR = path.join(process.cwd(), 'app/content/projects');

export function getAllProjects(): Project[] {
  const files = fs.readdirSync(PROJECTS_DIR);
  return files
    .filter((file) => file.endsWith('.json'))
    .map((file) => {
      const filePath = path.join(PROJECTS_DIR, file);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(fileContent) as Project;
    });
}
