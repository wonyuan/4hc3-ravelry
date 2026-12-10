import { createContext } from 'react';

import type { Project } from '@/types/project';
import type { User } from '@/types/user';

export interface Session {
  user: User | null;
  login: () => void;
  logout: () => void;
  ownedPatternIds: string[];
  purchase: (patternId: string) => void;
  projects: Project[];
  updateProject: (id: string, patch: Partial<Project>) => void;
  startProject: (patternId: string, size?: string | null) => string;
}

export const SessionContext = createContext<Session | null>(null);
