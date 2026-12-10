import { Avatar, Group, Paper, Rating, SimpleGrid, Stack, Text, Title } from '@mantine/core';
import dayjs from 'dayjs';

import type { Pattern } from '@/types/pattern';

export function ProjectReviews({ pattern }: { pattern: Pattern }) {
  if (pattern.reviews.length === 0) return null;

  return (
    <Stack gap="lg">
      <div>
        <Title order={2} fz={22}>
          Community reviews
        </Title>
        <Group gap="xs" mt={8}>
          <Rating value={pattern.rating} fractions={10} readOnly size="sm" />
          <Text size="sm" c="dimmed">
            {pattern.rating.toFixed(1)} average from {pattern.ratingCount} makers
          </Text>
        </Group>
      </div>

      <SimpleGrid cols={3} spacing="lg">
        {pattern.reviews.map((review) => (
          <Paper key={review.id} withBorder radius="lg" p="xl">
            <Group gap="sm" wrap="nowrap">
              <Avatar radius="xl" color="clay" size={36}>
                {review.author.slice(0, 2).toUpperCase()}
              </Avatar>
              <div>
                <Text fw={600} size="sm">
                  @{review.author}
                </Text>
                <Text size="xs" c="dimmed">
                  Rated {review.rating}/5 · {dayjs(review.date).format('MMM D')}
                </Text>
              </div>
            </Group>
            <Text size="sm" mt="md" lh={1.7}>
              {review.text}
            </Text>
          </Paper>
        ))}
      </SimpleGrid>
    </Stack>
  );
}
