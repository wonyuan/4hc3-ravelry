import { useState } from 'react';
import { Button, Group, List, Modal, Stack, Text, Title } from '@mantine/core';
import dayjs from 'dayjs';

import type { Submission } from '@/types/submission';

type FeedbackModalProps = {
  submission: Submission | null;
  onClose: () => void;
  onResubmit: (submission: Submission) => void;
};

export function FeedbackModal({ submission, onClose, onResubmit }: FeedbackModalProps) {
  // Keep showing the last submission while the modal animates closed.
  const [shown, setShown] = useState(submission);
  if (submission && submission !== shown) setShown(submission);
  const feedback = shown?.feedback;

  return (
    <Modal
      opened={Boolean(submission)}
      onClose={onClose}
      title="Reviewer feedback"
      size="lg"
      radius="lg"
      centered
      closeButtonProps={{ 'aria-label': 'Close reviewer feedback' }}
      overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
      styles={{ title: { fontWeight: 700, fontSize: 'var(--mantine-font-size-lg)' } }}
    >
      {shown && (
        <Stack gap="md">
          <div>
            <Title order={3} size="h4">
              {shown.details.title}
            </Title>
            {feedback && (
              <Text size="sm" c="dimmed">
                Rejected by {feedback.reviewer} on{' '}
                {dayjs(feedback.reviewedAt).format('MMM D, YYYY')}
              </Text>
            )}
          </div>

          {feedback ? (
            <>
              <Text size="sm">{feedback.summary}</Text>
              <div>
                <Title order={4} size="h5" mb={6}>
                  What needs to change
                </Title>
                <List size="sm" spacing="xs">
                  {feedback.issues.map((issue) => (
                    <List.Item key={issue}>{issue}</List.Item>
                  ))}
                </List>
              </div>
            </>
          ) : (
            <Text size="sm">The reviewer didn’t leave any details for this decision.</Text>
          )}

          <Group justify="flex-end" mt="sm">
            <Button variant="default" onClick={onClose}>
              Close
            </Button>
            <Button onClick={() => onResubmit(shown)}>Resubmit pattern</Button>
          </Group>
        </Stack>
      )}
    </Modal>
  );
}
