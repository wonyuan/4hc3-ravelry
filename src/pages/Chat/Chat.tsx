import { Title } from '@mantine/core';
import { useParams } from 'react-router';

export function Chat() {
  const { chatId } = useParams();
  return <Title order={1}>Chat: {chatId}</Title>;
}
