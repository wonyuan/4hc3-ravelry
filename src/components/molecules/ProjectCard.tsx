import { Badge, Card, Group, Image, Progress, Text } from '@mantine/core';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

import type { Pattern } from '@/types/pattern';
import type { Project } from '@/types/project';

import classes from './ProjectCard.module.css';

dayjs.extend(relativeTime);

interface ProjectCardProps {
  project: Project;
  pattern: Pattern;
  onClick: () => void;
}

export function ProjectCard({ project, pattern, onClick }: ProjectCardProps) {
  const totalSteps = pattern.sections.reduce((sum, s) => sum + s.steps.length, 0);
  const done = Math.min(project.completedStepIds.length, totalSteps);
  const finished = project.status === 'finished';
  const percent = finished ? 100 : totalSteps ? Math.round((done / totalSteps) * 100) : 0;

  return (
    <Card
      className={classes.card}
      withBorder
      radius="lg"
      padding="md"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Open ${project.name}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <Card.Section className={classes.media}>
        <Image
          className={classes.image}
          src={project.photo ?? pattern.image}
          alt={pattern.title}
          h={220}
          fit="cover"
        />
        <Badge
          className={classes.status}
          variant="white"
          color={finished ? 'teal' : 'clay'}
          radius="xl"
        >
          {finished ? 'Finished' : 'In progress'}
        </Badge>
      </Card.Section>

      <Text fw={600} mt="md" lineClamp={1}>
        {project.name}
      </Text>
      <Text size="xs" c="dimmed" lineClamp={1}>
        {pattern.title}
      </Text>

      <Progress
        value={percent}
        color={finished ? 'teal' : 'clay'}
        size="sm"
        radius="xl"
        mt="md"
        aria-label={`${percent}% complete`}
      />
      <Group justify="space-between" mt={6}>
        <Text size="xs" c="dimmed">
          {finished ? 'Done' : `Step ${done} of ${totalSteps}`}
        </Text>
        <Text size="xs" c="dimmed">
          {dayjs(project.lastWorkedAt).fromNow()}
        </Text>
      </Group>
    </Card>
  );
}
