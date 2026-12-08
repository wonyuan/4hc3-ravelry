import { Button, Card, SimpleGrid, Skeleton, Stack, Text } from '@mantine/core';
import { IconMoodEmpty } from '@tabler/icons-react';

import { PatternCard } from '@/components/molecules/PatternCard';
import { usePatternModal } from '@/hooks/usePatternModal';
import { useSession } from '@/session/useSession';
import type { Pattern } from '@/types/pattern';

interface PatternGridProps {
  patterns: Pattern[];
  loading?: boolean;
  emptyTitle?: string;
  onClearFilters?: () => void;
}

export function PatternGrid({
  patterns,
  loading = false,
  emptyTitle = 'No patterns match these filters',
  onClearFilters,
}: PatternGridProps) {
  const { open } = usePatternModal();
  const { ownedPatternIds } = useSession();

  if (loading) {
    return (
      <SimpleGrid cols={4} spacing="lg" verticalSpacing="lg" aria-busy="true">
        {Array.from({ length: 8 }, (_, i) => (
          <Card key={i} withBorder radius="lg" padding="md">
            <Card.Section>
              <Skeleton h={220} radius={0} />
            </Card.Section>
            <Skeleton h={14} w="70%" mt="md" />
            <Skeleton h={10} w="40%" mt={8} />
            <Skeleton h={10} w="55%" mt={14} />
            <Skeleton h={16} w="30%" mt={14} />
          </Card>
        ))}
      </SimpleGrid>
    );
  }

  if (patterns.length === 0) {
    return (
      <Stack align="center" gap="xs" py={64}>
        <IconMoodEmpty size={40} stroke={1.25} color="var(--mantine-color-gray-5)" />
        <Text fw={600}>{emptyTitle}</Text>
        <Text size="sm" c="dimmed">
          Try a different search or clear your filters.
        </Text>
        {onClearFilters && (
          <Button variant="default" radius="xl" size="xs" mt="xs" onClick={onClearFilters}>
            Clear filters
          </Button>
        )}
      </Stack>
    );
  }

  return (
    <SimpleGrid cols={4} spacing="lg" verticalSpacing="lg">
      {patterns.map((pattern) => (
        <PatternCard
          key={pattern.id}
          pattern={pattern}
          owned={ownedPatternIds.includes(pattern.id)}
          onClick={() => open(pattern.id)}
        />
      ))}
    </SimpleGrid>
  );
}
