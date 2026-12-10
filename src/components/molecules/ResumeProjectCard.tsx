import { Button, Group, Image, Paper, Progress, Stack, Text } from '@mantine/core';
import dayjs from 'dayjs';
import { Link } from 'react-router';

import { getProgress } from '@/data/progress';
import { paths } from '@/routes/paths';
import type { Pattern } from '@/types/pattern';
import type { Project } from '@/types/project';

interface ResumeProjectCardProps {
  project: Project;
  pattern: Pattern;
}

export function ResumeProjectCard({ project, pattern }: ResumeProjectCardProps) {
  const { current, percent } = getProgress(pattern, project);
  const to = paths.project(project.id);

  return (
    <Paper withBorder radius="lg" px="lg" py="md">
      <Group justify="space-between" wrap="nowrap" gap="xl">
        <Group gap="lg" wrap="nowrap" style={{ flex: 1, minWidth: 0 }}>
          <Link to={to} aria-label={`Open ${project.name}`}>
            <Image
              src={project.photo ?? pattern.image}
              alt={project.name}
              w={96}
              h={96}
              radius="md"
              fit="cover"
            />
          </Link>
          <Stack gap={6} style={{ flex: 1, minWidth: 0 }}>
            <Text fw={600} lineClamp={1}>
              {project.name}
            </Text>
            <Text size="sm" c="dimmed" lineClamp={1}>
              {current ? `Up next: ${current.step.label}` : 'All steps ticked'} · {percent}% done
            </Text>
            <Progress
              value={percent}
              size="sm"
              radius="xl"
              maw={400}
              aria-label={`${percent}% complete`}
            />
            <Text size="xs" c="dimmed">
              Last worked {dayjs(project.lastWorkedAt).format('ddd, MMM D')}
            </Text>
          </Stack>
        </Group>
        <Button component={Link} to={to} size="md" radius="xl">
          Continue
        </Button>
      </Group>
    </Paper>
  );
}
