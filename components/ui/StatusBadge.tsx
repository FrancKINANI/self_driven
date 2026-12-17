import type { Project } from '@/lib/types';
import { getProjectStatus } from '@/lib/projects';

export default function StatusBadge({ project }: { project: Project }) {
  const status = getProjectStatus(project);
  return (
    <span className={`status ${status.className}`} title={status.description}>
      {status.label}
    </span>
  );
}
