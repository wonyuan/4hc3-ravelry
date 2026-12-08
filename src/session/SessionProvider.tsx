import { useMemo, useState, type ReactNode } from 'react';
import { useLocalStorage } from '@mantine/hooks';

import { mockUser } from '@/data/users';
import { SessionContext, type Session } from '@/session/SessionContext';

export function SessionProvider({ children }: { children: ReactNode }) {
  const [loggedIn, setLoggedIn] = useLocalStorage<boolean>({
    key: 'demo-logged-in',
    defaultValue: true,
    getInitialValueInEffect: false,
  });
  const [ownedPatternIds, setOwnedPatternIds] = useState(mockUser.ownedPatternIds);

  const session = useMemo<Session>(
    () => ({
      user: loggedIn ? mockUser : null,
      login: () => setLoggedIn(true),
      logout: () => setLoggedIn(false),
      ownedPatternIds,
      purchase: (patternId) =>
        setOwnedPatternIds((ids) => (ids.includes(patternId) ? ids : [...ids, patternId])),
    }),
    [loggedIn, setLoggedIn, ownedPatternIds],
  );

  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}
