import { useMemo, useState, type ReactNode } from 'react';
import { useLocalStorage } from '@mantine/hooks';
import dayjs from 'dayjs';

import { getPattern } from '@/data/patterns';
import { projects as seedProjects } from '@/data/projects';
import { mockUser } from '@/data/users';
import { SessionContext, type Session } from '@/session/SessionContext';
import type { Project } from '@/types/project';
import type { UserRole } from '@/types/user';

const today = () => dayjs().format('YYYY-MM-DD');

export function SessionProvider({ children }: { children: ReactNode }) {
  const [loggedIn, setLoggedIn] = useLocalStorage<boolean>({
    key: 'demo-logged-in',
    defaultValue: true,
    getInitialValueInEffect: false,
  });
  const [role, setRole] = useLocalStorage<UserRole>({
    key: 'demo-role',
    defaultValue: 'crafter',
    getInitialValueInEffect: false,
  });
  const [ownedPatternIds, setOwnedPatternIds] = useState(mockUser.ownedPatternIds);
  const [projects, setProjects] = useState<Project[]>(seedProjects);

  const session = useMemo<Session>(
    () => ({
      user: loggedIn ? mockUser : null,
      role,
      login: (nextRole = 'crafter') => {
        setRole(nextRole);
        setLoggedIn(true);
      },
      logout: () => setLoggedIn(false),
      ownedPatternIds,
      purchase: (patternId) =>
        setOwnedPatternIds((ids) => (ids.includes(patternId) ? ids : [...ids, patternId])),
      projects,
      updateProject: (id, patch) =>
        setProjects((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p))),
      startProject: (patternId, size) => {
        const existing = projects.find((p) => p.patternId === patternId);
        if (existing) return existing.id;
        const pattern = getPattern(patternId);
        const project: Project = {
          id: patternId,
          patternId,
          name: pattern?.title ?? 'New project',
          status: 'in-progress',
          size: size ?? pattern?.sizes[0] ?? '',
          yarn: pattern?.yarn ?? '',
          startedAt: today(),
          lastWorkedAt: today(),
          completedStepIds: [],
          notes: '',
        };
        setProjects((list) => [...list, project]);
        return project.id;
      },
    }),
    [loggedIn, setLoggedIn, role, setRole, ownedPatternIds, projects],
  );

  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}
