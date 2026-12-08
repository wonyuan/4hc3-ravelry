import { Badge, Card, Group, Image, Rating, Text } from '@mantine/core';

import type { Pattern } from '@/types/pattern';

import classes from './PatternCard.module.css';

interface PatternCardProps {
  pattern: Pattern;
  owned?: boolean;
  onClick: () => void;
}

export function PatternCard({ pattern, owned = false, onClick }: PatternCardProps) {
  return (
    <Card
      className={classes.card}
      withBorder
      radius="lg"
      padding="md"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View ${pattern.title}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <Card.Section>
        <Image src={pattern.image} alt={pattern.title} h={220} fit="cover" />
      </Card.Section>

      <Text fw={600} mt="md" lineClamp={1}>
        {pattern.title}
      </Text>
      <Text size="xs" c="dimmed">
        by @{pattern.designer.username}
      </Text>

      <Group gap={6} mt="xs">
        <Rating value={pattern.rating} fractions={10} readOnly size="xs" />
        <Text size="xs" fw={600}>
          {pattern.rating.toFixed(1)}
        </Text>
        <Text size="xs" c="dimmed">
          ({pattern.ratingCount})
        </Text>
      </Group>

      <Group justify="space-between" mt="sm">
        <Text fw={700} c={pattern.price === 0 ? 'teal.7' : undefined}>
          {pattern.price === 0 ? 'Free' : `$${pattern.price.toFixed(2)}`}
        </Text>
        {owned ? (
          <Badge variant="light" color="teal">
            Owned
          </Badge>
        ) : (
          <Badge variant="default">{pattern.difficulty}</Badge>
        )}
      </Group>
    </Card>
  );
}
