import type { ReactNode } from 'react';
import { Center, Group, Paper, SimpleGrid, Skeleton, Text } from '@mantine/core';
import { IconCheck, IconHourglassHigh, IconStack2, IconX } from '@tabler/icons-react';

import { statusColors } from '@/theme/colors';
import type { Submission } from '@/types/submission';

type SubmissionStatsProps = {
  submissions: Submission[];
  loading: boolean;
};

/** Same circle as the progress stepper, so each count matches its stage's colour and icon. */
function StatusIcon({
  colors,
  children,
}: {
  colors?: (typeof statusColors)[keyof typeof statusColors];
  children: ReactNode;
}) {
  return (
    <Center
      aria-hidden
      w={26}
      h={26}
      style={{
        borderRadius: '50%',
        flexShrink: 0,
        backgroundColor: colors?.fill ?? 'var(--mantine-color-gray-1)',
        border: `1px solid ${colors?.border ?? 'var(--mantine-color-gray-6)'}`,
        color: colors?.icon ?? 'var(--mantine-color-gray-8)',
      }}
    >
      {children}
    </Center>
  );
}

export function SubmissionStats({ submissions, loading }: SubmissionStatsProps) {
  const count = (statuses: Submission['status'][]) =>
    submissions.filter((s) => statuses.includes(s.status)).length;

  const stats = [
    {
      label: 'Total submitted',
      value: submissions.length,
      icon: (
        <StatusIcon>
          <IconStack2 size={16} />
        </StatusIcon>
      ),
    },
    {
      label: 'Accepted',
      value: count(['accepted']),
      icon: (
        <StatusIcon colors={statusColors.accepted}>
          <IconCheck size={16} />
        </StatusIcon>
      ),
    },
    {
      label: 'Rejected',
      value: count(['rejected']),
      icon: (
        <StatusIcon colors={statusColors.rejected}>
          <IconX size={16} />
        </StatusIcon>
      ),
    },
    {
      label: 'Under review',
      value: count(['submitted', 'under-review']),
      icon: (
        <StatusIcon colors={statusColors.review}>
          <IconHourglassHigh size={16} />
        </StatusIcon>
      ),
    },
  ];

  return (
    <SimpleGrid
      component="ul"
      aria-label="Submission summary"
      aria-busy={loading || undefined}
      cols={{ base: 2, sm: 4 }}
      spacing="sm"
      m={0}
      p={0}
      style={{ listStyle: 'none' }}
    >
      {stats.map((stat) => (
        <Paper key={stat.label} component="li" withBorder radius="md" p="md">
          <Group gap="sm" wrap="nowrap">
            {stat.icon}
            {loading ? (
              <Skeleton h={30} w={32} />
            ) : (
              <Text fz={28} fw={700} lh={1}>
                {stat.value}
              </Text>
            )}
          </Group>
          <Text size="sm" c="dimmed" mt={6}>
            {stat.label}
          </Text>
        </Paper>
      ))}
    </SimpleGrid>
  );
}
