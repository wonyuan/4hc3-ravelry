import { useState } from 'react';
import {
  Button,
  CloseButton,
  Group,
  Image,
  Modal,
  Paper,
  Rating,
  Stack,
  Text,
  Textarea,
  Title,
} from '@mantine/core';
import { Dropzone, IMAGE_MIME_TYPE } from '@mantine/dropzone';
import { IconPhotoPlus } from '@tabler/icons-react';

import type { FlatStep } from '@/data/progress';

const modalProps = {
  radius: 'lg',
  padding: 'xl',
  centered: true,
  withCloseButton: false,
  overlayProps: { backgroundOpacity: 0.45, blur: 2 },
} as const;

interface SomethingWrongProps {
  opened: boolean;
  onClose: () => void;
  recent: FlatStep[];
  onGoBack: (step: FlatStep) => void;
}

export function SomethingWrongModal({ opened, onClose, recent, onGoBack }: SomethingWrongProps) {
  return (
    <Modal opened={opened} onClose={onClose} size={560} {...modalProps}>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Title order={2} fz={24}>
          Something’s wrong?
        </Title>
        <CloseButton onClick={onClose} aria-label="Close" />
      </Group>
      <Text size="sm" c="dimmed" mt="xs">
        Count your stitches and compare with the number in brackets. Then go back to the last step
        that looked right.
      </Text>

      <Text fw={700} size="sm" mt="lg" mb="xs">
        Steps you finished recently
      </Text>
      <Stack gap="xs">
        {recent.map((s) => (
          <Paper key={s.step.id} bg="gray.0" radius="md" p="sm" pl="md">
            <Group justify="space-between" wrap="nowrap">
              <div>
                <Text fw={600} size="sm">
                  {s.step.label}
                </Text>
                <Text size="xs" c="dimmed">
                  {s.section.title}
                </Text>
              </div>
              <Button size="xs" radius="xl" variant="light" onClick={() => onGoBack(s)}>
                Go back to {s.step.label}
              </Button>
            </Group>
          </Paper>
        ))}
      </Stack>

      <Button variant="default" radius="xl" mt="lg" onClick={onClose}>
        Cancel
      </Button>
    </Modal>
  );
}

interface SaveExitProps {
  opened: boolean;
  onClose: () => void;
  onLeave: () => void;
  currentLabel?: string;
  lastLabel?: string;
}

export function SaveExitModal({
  opened,
  onClose,
  onLeave,
  currentLabel,
  lastLabel,
}: SaveExitProps) {
  return (
    <Modal opened={opened} onClose={onClose} size={460} {...modalProps}>
      <Title order={2} fz={24}>
        Saved!{currentLabel ? ` You’re on ${currentLabel}.` : ''}
      </Title>
      <Text size="sm" c="dimmed" mt="xs">
        {lastLabel ? `Last finished: ${lastLabel}.` : 'Nothing ticked off yet.'} We’ll bring you
        right back here next time.
      </Text>
      <Group mt="lg">
        <Button variant="default" radius="xl" onClick={onClose}>
          Keep going
        </Button>
        <Button radius="xl" onClick={onLeave}>
          Back to my projects
        </Button>
      </Group>
    </Modal>
  );
}

interface FinishProps {
  opened: boolean;
  onClose: () => void;
  projectName: string;
  totalSteps: number;
  onSave: (result: { photo?: string; rating: number; notes: string }) => void;
}

export function FinishProjectModal({
  opened,
  onClose,
  projectName,
  totalSteps,
  onSave,
}: FinishProps) {
  const [photo, setPhoto] = useState<string>();
  const [rating, setRating] = useState(0);
  const [notes, setNotes] = useState('');

  return (
    <Modal opened={opened} onClose={onClose} size={520} {...modalProps}>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <div>
          <Title order={2} fz={24}>
            Project complete
          </Title>
          <Text size="sm" c="dimmed" mt={4}>
            {projectName} · all {totalSteps} steps finished.
          </Text>
        </div>
        <CloseButton onClick={onClose} aria-label="Close" />
      </Group>

      <Dropzone
        mt="lg"
        radius="lg"
        accept={IMAGE_MIME_TYPE}
        maxFiles={1}
        onDrop={([file]) => file && setPhoto(URL.createObjectURL(file))}
        p={photo ? 0 : 'xl'}
      >
        {photo ? (
          <Image src={photo} alt="Your finished project" h={200} radius="lg" fit="cover" />
        ) : (
          <Stack align="center" gap={4} py="md" style={{ pointerEvents: 'none' }}>
            <IconPhotoPlus size={28} stroke={1.5} color="var(--mantine-color-gray-6)" />
            <Text size="sm" c="dimmed">
              Add a photo of your finished project
            </Text>
          </Stack>
        )}
      </Dropzone>

      <Text fw={700} size="sm" mt="lg" mb={6}>
        How was this pattern?
      </Text>
      <Rating value={rating} onChange={setRating} size="lg" />

      <Textarea
        mt="lg"
        label="Notes for next time"
        placeholder="e.g. went up a hook size for the cuffs"
        autosize
        minRows={3}
        value={notes}
        onChange={(e) => setNotes(e.currentTarget.value)}
      />

      <Button radius="xl" mt="lg" onClick={() => onSave({ photo, rating, notes })}>
        Save to my projects
      </Button>
    </Modal>
  );
}
