export type ProjectStatus = 'in-progress' | 'finished';

export interface Project {
  id: string;
  patternId: string;
  name: string;
  status: ProjectStatus;
  size: string;
  yarn: string;
  startedAt: string;
  lastWorkedAt: string;
  completedStepIds: string[];
  notes: string;
  rating?: number;
  photo?: string;
}
