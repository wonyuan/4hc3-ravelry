import {
  Button,
  Card,
  Group,
  SegmentedControl,
  SimpleGrid,
  Skeleton,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconMoodEmpty, IconPlus } from '@tabler/icons-react';
import { useNavigate, useSearchParams } from 'react-router';

import { ProjectCard } from '@/components/molecules/ProjectCard';
import { getPattern } from '@/data/patterns';
import { useMockLoading } from '@/hooks/useMockLoading';
import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';
import type { ProjectStatus } from '@/types/project';

type Filter = 'all' | ProjectStatus;

export function Projects() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const filter = (params.get('status') as Filter | null) ?? 'all';
  const loading = useMockLoading(`projects|${filter}`);
  const { projects } = useSession();

  const items = [...projects]
    .sort((a, b) => b.lastWorkedAt.localeCompare(a.lastWorkedAt))
    .flatMap((project) => {
      const pattern = getPattern(project.patternId);
      return pattern ? [{ project, pattern }] : [];
    });

  const visible = items.filter((i) => filter === 'all' || i.project.status === filter);

  const changeFilter = (value: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === 'all') next.delete('status');
        else next.set('status', value);
        return next;
      },
      { replace: true },
    );

  return (
    <Stack gap="lg">
      <Group justify="space-between">
        <Title order={1} fz={28}>
          My projects
        </Title>
        <Group gap="sm">
          <SegmentedControl
            radius="xl"
            value={filter}
            onChange={changeFilter}
            data={[
              { value: 'all', label: 'All' },
              { value: 'in-progress', label: 'In progress' },
              { value: 'finished', label: 'Finished' },
            ]}
          />
          <Button
            radius="xl"
            variant="light"
            leftSection={<IconPlus size={16} />}
            onClick={() => navigate(paths.patterns)}
          >
            New project
          </Button>
        </Group>
      </Group>

      {loading ? (
        <SimpleGrid cols={4} spacing="lg" verticalSpacing="lg" aria-busy="true">
          {Array.from({ length: 4 }, (_, i) => (
            <Card key={i} withBorder radius="lg" padding="md">
              <Card.Section>
                <Skeleton h={220} radius={0} />
              </Card.Section>
              <Skeleton h={14} w="60%" mt="md" />
              <Skeleton h={10} w="45%" mt={8} />
              <Skeleton h={8} mt="md" />
              <Skeleton h={10} w="40%" mt={8} />
            </Card>
          ))}
        </SimpleGrid>
      ) : visible.length === 0 ? (
        <Stack align="center" gap="xs" py={64}>
          <IconMoodEmpty size={40} stroke={1.25} color="var(--mantine-color-gray-5)" />
          <Text fw={600}>
            {filter === 'all' ? 'No projects yet' : `No ${filter.replace('-', ' ')} projects`}
          </Text>
          <Text size="sm" c="dimmed">
            Find a pattern you love and start something new.
          </Text>
          <Button radius="xl" size="xs" mt="xs" onClick={() => navigate(paths.patterns)}>
            Browse patterns
          </Button>
        </Stack>
      ) : (
        <SimpleGrid cols={4} spacing="lg" verticalSpacing="lg">
          {visible.map(({ project, pattern }) => (
            <ProjectCard
              key={project.id}
              project={project}
              pattern={pattern}
              onClick={() => navigate(paths.project(project.id))}
            />
          ))}
        </SimpleGrid>
      )}
    </Stack>
  );
}
