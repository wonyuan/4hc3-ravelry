import { Badge, Group, Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core';

import type { Pattern } from '@/types/pattern';

export function ProjectAbout({ pattern }: { pattern: Pattern }) {
  const facts = [
    { label: 'Skill level', value: pattern.difficulty },
    { label: 'Time', value: pattern.timeEstimate },
    { label: 'Yarn weight', value: pattern.yarnWeight },
    { label: 'Finished size', value: pattern.finishedSize },
  ];

  return (
    <Stack gap="lg">
      <Title order={2} fz={22}>
        About this pattern
      </Title>

      <Text size="md" lh={1.75} maw={760}>
        {pattern.description}
      </Text>

      <SimpleGrid cols={4} spacing="md">
        {facts.map((fact) => (
          <Paper key={fact.label} bg="gray.0" radius="lg" px="lg" py="md">
            <Text size="xs" c="dimmed">
              {fact.label}
            </Text>
            <Text size="sm" fw={600} mt={2}>
              {fact.value}
            </Text>
          </Paper>
        ))}
      </SimpleGrid>

      <div>
        <Text size="sm" fw={700} mb={6}>
          Gauge
        </Text>
        <Text size="sm" c="dimmed">
          {pattern.gauge}
        </Text>
      </div>

      {pattern.techniques.length > 0 && (
        <div>
          <Text size="sm" fw={700} mb={8}>
            Techniques
          </Text>
          <Group gap={8}>
            {pattern.techniques.map((t) => (
              <Badge key={t} variant="default" radius="xl" tt="none" fw={500} size="lg">
                {t}
              </Badge>
            ))}
          </Group>
        </div>
      )}
    </Stack>
  );
}
