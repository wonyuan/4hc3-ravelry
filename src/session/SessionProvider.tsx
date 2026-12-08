import { useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '@mantine/hooks';

import { mockUsers } from '@/data/users';
import { SessionContext, type Session } from '@/session/SessionContext';

export function SessionProvider({ children }: { children: ReactNode }) {
  const [userId, setUserId, removeUserId] = useLocalStorage<string | null>({
    key: 'demo-user-id',
    defaultValue: mockUsers[0].id,
    getInitialValueInEffect: false,
  });

  const session = useMemo<Session>(() => {
    const user = mockUsers.find((u) => u.id === userId) ?? null;
    return {
      user,
      isCreator: user?.role === 'creator',
      login: setUserId,
      logout: removeUserId,
    };
  }, [userId, setUserId, removeUserId]);

  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}
