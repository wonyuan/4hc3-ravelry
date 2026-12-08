import { Title } from '@mantine/core';
import { useParams } from 'react-router';

export function Submission() {
  const { submissionId } = useParams();
  return <Title order={1}>Submission: {submissionId}</Title>;
}
