import type { Project } from '@/types/project';

import data from './projects.json';

export const projects = data as Project[];

export const getProject = (id: string) => projects.find((p) => p.id === id);
