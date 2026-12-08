import { useEffect, useState } from 'react';

export function useMockLoading(key: string, delay = 500) {
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadedKey(key), delay);
    return () => window.clearTimeout(timer);
  }, [key, delay]);

  return loadedKey !== key;
}
