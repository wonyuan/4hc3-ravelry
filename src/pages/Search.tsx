import { Title } from '@mantine/core';
import { useSearchParams } from 'react-router';

export function Search() {
  const [searchParams] = useSearchParams();
  return <Title order={1}>Search results: {searchParams.get('q')}</Title>;
}
