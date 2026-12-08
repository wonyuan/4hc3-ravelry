import { Title } from '@mantine/core';
import { useParams } from 'react-router';

export function Thread() {
  const { threadId } = useParams();
  return <Title order={1}>Thread: {threadId}</Title>;
}
