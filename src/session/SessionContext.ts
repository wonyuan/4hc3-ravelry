import { createContext } from 'react';

import type { User } from '@/types/user';

export interface Session {
  user: User | null;
  login: () => void;
  logout: () => void;
  ownedPatternIds: string[];
  purchase: (patternId: string) => void;
}

export const SessionContext = createContext<Session | null>(null);
