export type ProjectStatus = 'in-progress' | 'finished';

export interface Stroke {
  id: string;
  tool: 'pen' | 'highlighter';
  points: [number, number][];
}

export interface TextNote {
  id: string;
  x: number;
  y: number;
  text: string;
}

export interface Annotations {
  strokes: Stroke[];
  notes: TextNote[];
}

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
  annotations?: Annotations;
}
