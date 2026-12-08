import { Button, SimpleGrid, Stack, Text } from '@mantine/core';
import { IconMoodEmpty } from '@tabler/icons-react';

import { PatternCard } from '@/components/molecules/PatternCard';
import { usePatternModal } from '@/hooks/usePatternModal';
import { useSession } from '@/session/useSession';
import type { Pattern } from '@/types/pattern';

interface PatternGridProps {
  patterns: Pattern[];
  onClearFilters?: () => void;
}

export function PatternGrid({ patterns, onClearFilters }: PatternGridProps) {
  const { open } = usePatternModal();
  const { ownedPatternIds } = useSession();

  if (patterns.length === 0) {
    return (
      <Stack align="center" gap="xs" py={64}>
        <IconMoodEmpty size={40} stroke={1.25} color="var(--mantine-color-gray-5)" />
        <Text fw={600}>No patterns match these filters</Text>
        <Text size="sm" c="dimmed">
          Try a different category or clear your filters.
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
