import { createContext } from 'react';

import type { Project } from '@/types/project';
import type { User, UserRole } from '@/types/user';

export interface Session {
  user: User | null;
  /** Whether the user entered as a crafter or a pattern creator. */
  role: UserRole;
  login: (role?: UserRole) => void;
  logout: () => void;
  ownedPatternIds: string[];
  purchase: (patternId: string) => void;
  projects: Project[];
  updateProject: (id: string, patch: Partial<Project>) => void;
  startProject: (patternId: string, size?: string | null) => string;
}

export const SessionContext = createContext<Session | null>(null);
