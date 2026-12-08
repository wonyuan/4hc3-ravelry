import { useSearchParams } from 'react-router';

export function usePatternModal() {
  const [searchParams, setSearchParams] = useSearchParams();

  const open = (patternId: string) =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('pattern', patternId);
      return next;
    });

  const close = () =>
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete('pattern');
      return next;
    });

  return { patternId: searchParams.get('pattern'), open, close };
}
