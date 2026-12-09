import { currentProjects, oldProjects, type ProjectsProps } from '../../data/Projects';

const ERAS = ['today', 'archive'] as const;
type Era = (typeof ERAS)[number];

const projectsByEra: Record<Era, ProjectsProps[]> = {
  today: currentProjects,
  archive: oldProjects,
};

const ERA_LABELS: Record<Era, string> = {
  today: "Today's work",
  archive: 'Old projects',
};

function pad(n: number) {
  return String(n).padStart(2, '0');
}

export { ERAS, ERA_LABELS, projectsByEra, pad };
export type { Era };
