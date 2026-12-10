import { useState } from 'react';
import {
  Anchor,
  Badge,
  Button,
  Checkbox,
  Divider,
  Group,
  Image,
  Paper,
  Progress,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import dayjs from 'dayjs';

import type { getProgress } from '@/data/progress';
import { usePatternModal } from '@/hooks/usePatternModal';
import type { Pattern } from '@/types/pattern';
import type { Project } from '@/types/project';

interface ProjectHeroProps {
  project: Project;
  pattern: Pattern;
  progress: ReturnType<typeof getProgress>;
  onContinue: () => void;
  onReset: () => void;
}

export function ProjectHero({ project, pattern, progress, onContinue, onReset }: ProjectHeroProps) {
  const { open } = usePatternModal();
  const finished = project.status === 'finished';
  const { current, lastFinished, finishedCount, total, percent } = progress;
  const lastWorked = dayjs(project.lastWorkedAt);
  const materials = [`${pattern.yarn} (${pattern.yardage})`, pattern.tools, ...pattern.notions];
  const [packed, setPacked] = useState<string[]>([]);

  const heading = finished
    ? 'You finished this project!'
    : current
      ? finishedCount === 0
        ? `Ready to start ${current.step.label}`
        : `You left off on ${current.step.label}`
      : 'Every step is ticked off';

  return (
    <Stack gap={40}>
      <div>
        <Group gap="sm" align="center">
          <Title order={1} fz={28}>
            {project.name}
          </Title>
          <Badge variant="light" color={finished ? 'teal' : 'clay'} radius="xl">
            {finished ? 'Finished' : 'In progress'}
          </Badge>
        </Group>
        <Group gap="sm" mt={8} c="dimmed" fz="sm">
          <span>Started {dayjs(project.startedAt).format('MMM D')}</span>
          <Divider orientation="vertical" />
          <span>
            <Anchor size="sm" component="button" onClick={() => open(pattern.id)}>
              {pattern.title}
            </Anchor>{' '}
            by @{pattern.designer.username}
          </span>
          <Divider orientation="vertical" />
          <span>Size {project.size}</span>
        </Group>
      </div>

      <SimpleGrid cols={2} spacing={48} style={{ gridTemplateColumns: '400px 1fr' }}>
        <Image
          src={project.photo ?? pattern.image}
          alt={project.name}
          h={400}
          w={400}
          radius="lg"
          fit="cover"
        />

        <Stack gap="md" justify="space-between">
          <div>
            <Title order={2} fz={30} lh={1.2}>
              {heading}
            </Title>
            <Text c="dimmed" size="sm" mt={8}>
              {finished ? 'Finished' : 'Last worked'} {lastWorked.format('ddd, MMM D')} (
              {lastWorked.fromNow()})
            </Text>

            <Progress
              value={finished ? 100 : percent}
              color={finished ? 'teal' : 'clay'}
              size="md"
              radius="xl"
              mt="lg"
              aria-label={`${percent}% complete`}
            />
            <Group justify="space-between" mt={8}>
              <Text size="sm" c="dimmed">
                {finishedCount} of {total} steps finished
              </Text>
              {lastFinished && !finished && (
                <Text size="sm" c="dimmed">
                  Last finished: {lastFinished.step.label}
                </Text>
              )}
            </Group>
          </div>

          <Paper bg="gray.0" radius="lg" p="lg">
            <Text fw={700} size="sm" mb="xs">
              Materials
            </Text>
            <Checkbox.Group value={packed} onChange={setPacked}>
              <Stack gap={10}>
                {materials.map((item) => (
                  <Checkbox key={item} value={item} label={item} size="sm" radius="sm" />
                ))}
              </Stack>
            </Checkbox.Group>
          </Paper>

          <Group gap="md">
            <Button size="md" radius="xl" onClick={onContinue}>
              {finished || !current ? 'View pattern steps' : 'Continue'}
            </Button>
            {finishedCount > 0 && (
              <Button variant="subtle" color="gray" radius="xl" onClick={onReset}>
                Reset progress
              </Button>
            )}
          </Group>
        </Stack>
      </SimpleGrid>
    </Stack>
  );
}
