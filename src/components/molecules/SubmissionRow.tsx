import type { MouseEvent } from 'react';
import { Anchor, Box, Button, Group, Paper, Text, VisuallyHidden } from '@mantine/core';
import { IconArchive, IconMessageCircle } from '@tabler/icons-react';
import dayjs from 'dayjs';

import { SubmissionProgress } from '@/components/molecules/SubmissionProgress';
import { craftLabels } from '@/data/submissionStatus';
import type { Submission } from '@/types/submission';

type SubmissionRowProps = {
  submission: Submission;
  onView: () => void;
  onArchive: () => void;
  onFeedback: () => void;
};

export function SubmissionRow({ submission, onView, onArchive, onFeedback }: SubmissionRowProps) {
  const { details, status } = submission;
  const title = details.title;

  // The whole row is clickable for mouse users; keyboard and screen reader users
  // use the title button. Action buttons stop the click from opening details too.
  const action = (handler: () => void) => (e: MouseEvent) => {
    e.stopPropagation();
    handler();
  };

  return (
    <Paper
      withBorder
      radius="md"
      p="md"
      onClick={onView}
      style={{ cursor: 'pointer' }}
      component="li"
    >
      <Group justify="space-between" align="center" gap="lg">
        <Box miw={200} style={{ flex: '1 1 200px' }}>
          <Anchor
            component="button"
            type="button"
            onClick={action(onView)}
            c="inherit"
            fw={700}
            underline="hover"
            ta="left"
          >
            {title}
            <VisuallyHidden>, view submission details</VisuallyHidden>
          </Anchor>
          <Text size="sm" c="dimmed">
            {craftLabels[details.craft]} · {details.patternType} · Submitted{' '}
            {dayjs(submission.submittedAt).format('MMM D, YYYY')}
          </Text>
        </Box>

        <Box miw={300} style={{ flex: '2 1 300px' }}>
          <SubmissionProgress status={status} />
        </Box>

        <Box miw={170} ta="right">
          {status === 'accepted' && (
            <Button
              variant="default"
              leftSection={<IconArchive size={16} aria-hidden />}
              onClick={action(onArchive)}
              aria-label={`Move to history: ${title}`}
            >
              Move to history
            </Button>
          )}
          {status === 'rejected' && (
            <Button
              variant="default"
              leftSection={<IconMessageCircle size={16} aria-hidden />}
              onClick={action(onFeedback)}
              aria-label={`Get feedback for ${title}`}
            >
              Get feedback
            </Button>
          )}
        </Box>
      </Group>
    </Paper>
  );
}
