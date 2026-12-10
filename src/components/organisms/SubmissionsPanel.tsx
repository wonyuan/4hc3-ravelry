import { useRef, useState } from 'react';
import {
  Anchor,
  Box,
  Button,
  Group,
  Paper,
  Skeleton,
  Stack,
  Tabs,
  Text,
  VisuallyHidden,
} from '@mantine/core';
import { IconArchive, IconChevronRight } from '@tabler/icons-react';
import { Link } from 'react-router';

import { SubmissionRow } from '@/components/molecules/SubmissionRow';
import { craftLabels } from '@/data/submissionStatus';
import { paths } from '@/routes/paths';
import type { Submission } from '@/types/submission';

type SubmissionsPanelProps = {
  submissions: Submission[];
  loading: boolean;
  onView: (submission: Submission) => void;
  onArchive: (submission: Submission) => Promise<void>;
  onArchiveAccepted: () => Promise<void>;
  onFeedback: (submission: Submission) => void;
};

export function SubmissionsPanel({
  submissions,
  loading,
  onView,
  onArchive,
  onArchiveAccepted,
  onFeedback,
}: SubmissionsPanelProps) {
  const inProgress = submissions.filter((s) => !s.archived);
  const history = submissions.filter((s) => s.archived);
  const acceptedCount = inProgress.filter((s) => s.status === 'accepted').length;
  const listRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<string | null>('in-progress');

  const archive = async (submission: Submission) => {
    await onArchive(submission);
    // The row (and its focused button) is gone, so keep focus nearby.
    listRef.current?.focus();
  };

  const archiveAccepted = async () => {
    await onArchiveAccepted();
    // The button becomes disabled and loses focus, so keep focus nearby.
    listRef.current?.focus();
  };

  const loadingState = (
    <Stack gap="sm" aria-busy="true">
      <VisuallyHidden role="status">Loading submissions…</VisuallyHidden>
      {[0, 1, 2].map((i) => (
        <Skeleton key={i} h={88} radius="md" />
      ))}
    </Stack>
  );

  return (
    <Tabs value={tab} onChange={setTab} keepMounted={false}>
      {/* The button sits beside the tab list, not inside it: a tablist may only contain tabs. */}
      <Group justify="space-between" align="flex-end" gap="md" mb="md" wrap="nowrap">
        <Tabs.List aria-label="Pattern submissions" style={{ flex: 1 }}>
          <Tabs.Tab value="in-progress">In progress</Tabs.Tab>
          <Tabs.Tab value="history">History</Tabs.Tab>
        </Tabs.List>
        {tab === 'in-progress' && !loading && inProgress.length > 0 && (
          <Button
            variant="default"
            leftSection={<IconArchive size={16} aria-hidden />}
            onClick={archiveAccepted}
            disabled={acceptedCount === 0}
            mb={4}
          >
            Move all accepted to history
          </Button>
        )}
      </Group>

      <Tabs.Panel value="in-progress">
        {loading ? (
          loadingState
        ) : inProgress.length === 0 ? (
          <Text c="dimmed">No submissions in progress. Submit a new pattern to get started.</Text>
        ) : (
          <Stack
            component="ul"
            gap="sm"
            m={0}
            p={0}
            ref={listRef}
            tabIndex={-1}
            aria-label="Submissions in progress"
            style={{ listStyle: 'none' }}
          >
            {inProgress.map((submission) => (
              <SubmissionRow
                key={submission.id}
                submission={submission}
                onView={() => onView(submission)}
                onArchive={() => archive(submission)}
                onFeedback={() => onFeedback(submission)}
              />
            ))}
          </Stack>
        )}
      </Tabs.Panel>

      <Tabs.Panel value="history">
        {loading ? (
          loadingState
        ) : history.length === 0 ? (
          <Text c="dimmed">No published patterns yet.</Text>
        ) : (
          <Stack
            component="ul"
            gap="sm"
            m={0}
            p={0}
            aria-label="Submission history"
            style={{ listStyle: 'none' }}
          >
            {history.map((submission) => (
              <Paper key={submission.id} component="li" withBorder radius="md">
                {submission.patternId ? (
                  <Anchor
                    component={Link}
                    to={paths.pattern(submission.patternId)}
                    c="inherit"
                    fw={600}
                    underline="hover"
                    p="md"
                    display="flex"
                    style={{ justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <Box>
                      <Text component="span" display="block" fw={700}>
                        {submission.details.title}
                      </Text>
                      <Text component="span" display="block" size="sm" c="dimmed" fw={400}>
                        {craftLabels[submission.details.craft]} · {submission.details.patternType}
                      </Text>
                    </Box>
                    <IconChevronRight size={18} aria-hidden />
                  </Anchor>
                ) : (
                  <Box p="md">
                    <Text fw={700}>{submission.details.title}</Text>
                    <Text size="sm" c="dimmed">
                      {craftLabels[submission.details.craft]} · {submission.details.patternType}
                    </Text>
                  </Box>
                )}
              </Paper>
            ))}
          </Stack>
        )}
      </Tabs.Panel>
    </Tabs>
  );
}
