import { Title } from '@mantine/core';
import { useParams } from 'react-router';

export function Project() {
  const { projectId } = useParams();
  return <Title order={1}>Project: {projectId}</Title>;
}
