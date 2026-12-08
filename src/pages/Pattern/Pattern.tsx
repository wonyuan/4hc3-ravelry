import { Title } from '@mantine/core';
import { useParams } from 'react-router';

export function Pattern() {
  const { patternId } = useParams();
  return <Title order={1}>Pattern: {patternId}</Title>;
}
