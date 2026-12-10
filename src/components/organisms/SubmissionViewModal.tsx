import { useState } from 'react';
import {
  Button,
  Group,
  Modal,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  TextInput,
} from '@mantine/core';
import { IconFileTypePdf } from '@tabler/icons-react';
import dayjs from 'dayjs';

import { ImagePlaceholder } from '@/components/atoms/ImagePlaceholder';
import { PatternDetailsFields } from '@/components/molecules/PatternDetailsFields';
import { formatPrice, statusLabels } from '@/data/submissionStatus';
import type { Submission } from '@/types/submission';

type SubmissionViewModalProps = {
  submission: Submission | null;
  onClose: () => void;
};

/** Read-only view of a submission's details. */
export function SubmissionViewModal({ submission, onClose }: SubmissionViewModalProps) {
  // Keep showing the last submission while the modal animates closed.
  const [shown, setShown] = useState(submission);
  if (submission && submission !== shown) setShown(submission);

  return (
    <Modal
      opened={Boolean(submission)}
      onClose={onClose}
      title="Pattern Submission"
      size="lg"
      radius="lg"
      centered
      closeButtonProps={{ 'aria-label': 'Close pattern submission' }}
      overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
      styles={{ title: { fontWeight: 700, fontSize: 'var(--mantine-font-size-lg)' } }}
    >
      {shown && (
        <Stack gap="lg">
          <Text size="sm">
            <b>Status:</b> {statusLabels[shown.status]} · Submitted{' '}
            {dayjs(shown.submittedAt).format('MMM D, YYYY')}
          </Text>

          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
            <Paper withBorder radius="md" p="sm">
              <Group gap="sm" wrap="nowrap">
                <IconFileTypePdf size={28} aria-hidden />
                <div>
                  <Text size="xs" c="dimmed">
                    Pattern PDF
                  </Text>
                  <Text size="sm" fw={600}>
                    {shown.fileName}
                  </Text>
                </div>
              </Group>
            </Paper>
            <Paper withBorder radius="md" p="sm">
              <Group gap="sm" wrap="nowrap">
                <ImagePlaceholder height={56} width={72} />
                <div>
                  <Text size="xs" c="dimmed">
                    Cover image
                  </Text>
                  <Text size="sm" fw={600}>
                    {shown.coverImage}
                  </Text>
                </div>
              </Group>
            </Paper>
          </SimpleGrid>

          <Textarea
            label="Pattern description"
            value={shown.description}
            placeholder="No description"
            readOnly
            autosize
            minRows={2}
          />

          <TextInput label="Price" value={formatPrice(shown.price)} readOnly w={220} />

          <PatternDetailsFields value={shown.details} readOnly />

          <Group justify="flex-end">
            <Button variant="default" onClick={onClose}>
              Close
            </Button>
          </Group>
        </Stack>
      )}
    </Modal>
  );
}
