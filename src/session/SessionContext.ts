import { createContext } from 'react';

import type { User } from '@/types/user';

export interface Session {
  user: User | null;
  isCreator: boolean;
  login: (userId: string) => void;
  logout: () => void;
}

export const SessionContext = createContext<Session | null>(null);
