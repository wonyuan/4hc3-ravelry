import { useState } from 'react';
import {
  Badge,
  Button,
  CloseButton,
  Group,
  Image,
  Modal,
  Paper,
  Radio,
  Rating,
  Stack,
  Stepper,
  Text,
  Textarea,
  Title,
} from '@mantine/core';
import { Dropzone, IMAGE_MIME_TYPE } from '@mantine/dropzone';
import { IconPhotoPlus } from '@tabler/icons-react';

import { TermText } from '@/components/molecules/TermText';
import type { FlatStep } from '@/data/progress';
import type { Term } from '@/types/pattern';

import classes from './ProjectModals.module.css';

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
  /** Every finished step, in pattern order. */
  finished: FlatStep[];
  steps: FlatStep[];
  terms: Term[];
  /** Rewind so `index` is the last finished step (-1 = start over). */
  onRewind: (index: number) => void;
  onRecheckCurrent: () => void;
}

type Problem = 'count' | 'mistake' | 'shape' | 'lost';

const PROBLEMS: { value: Problem; label: string; tip: string }[] = [
  {
    value: 'count',
    label: 'My stitch count is off',
    tip: 'Count the stitches in your last round and compare with the number in brackets.',
  },
  {
    value: 'mistake',
    label: 'I spotted a mistake',
    tip: 'Look for dropped, twisted or extra stitches as you check each step.',
  },
  {
    value: 'shape',
    label: 'The shape looks wrong',
    tip: 'Lay your work flat. Curling or ruffling usually means a missed increase or decrease.',
  },
  {
    value: 'lost',
    label: 'I lost my place',
    tip: 'Compare your work with each step until you find the last one you finished.',
  },
];

const stitchCount = (text: string) => text.match(/\((\d+ (?:sts?|points?))\)/i)?.[1];

export function SomethingWrongModal({ opened, onClose, ...rest }: SomethingWrongProps) {
  return (
    <Modal opened={opened} onClose={onClose} size={600} {...modalProps}>
      <RewindFlow onClose={onClose} {...rest} />
    </Modal>
  );
}

function RewindFlow({
  onClose,
  finished,
  steps,
  terms,
  onRewind,
  onRecheckCurrent,
}: Omit<SomethingWrongProps, 'opened'>) {
  const [stage, setStage] = useState(0);
  const [problem, setProblem] = useState<Problem>();
  const [cursor, setCursor] = useState(0);
  const [good, setGood] = useState<number>();

  const newestFirst = [...finished].reverse();
  const checking = newestFirst[cursor];
  const lastIndex = finished.at(-1)?.index ?? -1;
  const tip = PROBLEMS.find((p) => p.value === problem)?.tip;

  const choose = (index: number) => {
    setGood(index);
    setStage(2);
  };

  const undone = good === undefined ? [] : steps.slice(good + 1, lastIndex + 1);
  const resumeAt = good === undefined ? undefined : steps[good + 1];
  const count = checking && stitchCount(checking.step.text);

  return (
    <>
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Title order={2} fz={24}>
          Something’s wrong?
        </Title>
        <CloseButton onClick={onClose} aria-label="Close" />
      </Group>
      <Text size="sm" c="dimmed" mt={4}>
        We’ll help you find the last step that looks right and rewind to it.
      </Text>

      <Stepper active={stage} size="xs" mt="lg" mb="xl" allowNextStepsSelect={false}>
        <Stepper.Step label="What’s wrong" />
        <Stepper.Step label="Find the spot" />
        <Stepper.Step label="Rewind" />
      </Stepper>

      {stage === 0 && (
        <>
          <Radio.Group value={problem ?? null} onChange={(v) => setProblem(v as Problem)}>
            <Stack gap="xs">
              {PROBLEMS.map((p) => (
                <Radio.Card
                  key={p.value}
                  value={p.value}
                  radius="md"
                  p="md"
                  className={classes.choice}
                >
                  <Group wrap="nowrap" gap="sm">
                    <Radio.Indicator />
                    <Text fw={600} size="sm">
                      {p.label}
                    </Text>
                  </Group>
                </Radio.Card>
              ))}
            </Stack>
          </Radio.Group>
          <Group justify="flex-end" mt="xl">
            <Button variant="default" radius="xl" onClick={onClose}>
              Cancel
            </Button>
            <Button radius="xl" disabled={!problem} onClick={() => setStage(1)}>
              Next
            </Button>
          </Group>
        </>
      )}

      {stage === 1 && (
        <>
          {tip && (
            <Text size="sm" mb="md">
              {tip}
            </Text>
          )}
          {checking ? (
            <Paper withBorder radius="lg" p="lg">
              <Group justify="space-between" wrap="nowrap" mb={6}>
                <Text size="xs" c="dimmed" tt="uppercase" fw={700} lts={0.4}>
                  {checking.section.title} · {checking.step.label}
                </Text>
                <Text size="xs" c="dimmed">
                  {cursor === 0
                    ? 'Your last finished step'
                    : `${cursor} step${cursor > 1 ? 's' : ''} back`}
                </Text>
              </Group>
              <Text size="sm" lh={1.9}>
                <TermText text={checking.step.text} terms={terms} />
              </Text>
              {count && (
                <Badge mt="sm" variant="light" radius="xl" size="lg" tt="none">
                  You should have {count}
                </Badge>
              )}
            </Paper>
          ) : (
            <Paper bg="gray.0" radius="lg" p="lg">
              <Text fw={600} size="sm">
                Nothing looks right?
              </Text>
              <Text size="sm" c="dimmed" mt={4}>
                You can start the pattern over from the first step.
              </Text>
            </Paper>
          )}

          <Text fw={700} size="sm" mt="lg">
            {checking ? 'Does your work match this step?' : 'Start over?'}
          </Text>
          <Group justify="space-between" mt="sm">
            <Button
              variant="subtle"
              color="gray"
              radius="xl"
              onClick={() => (cursor === 0 ? setStage(0) : setCursor(cursor - 1))}
            >
              Back
            </Button>
            {checking ? (
              <Group gap="xs">
                <Button variant="default" radius="xl" onClick={() => setCursor(cursor + 1)}>
                  No, check the step before
                </Button>
                <Button radius="xl" onClick={() => choose(checking.index)}>
                  Yes, this looks right
                </Button>
              </Group>
            ) : (
              <Button radius="xl" onClick={() => choose(-1)}>
                Start over
              </Button>
            )}
          </Group>
        </>
      )}

      {stage === 2 && good !== undefined && (
        <>
          {undone.length === 0 ? (
            <Paper bg="gray.0" radius="lg" p="lg">
              <Text fw={600}>No need to rewind</Text>
              <Text size="sm" c="dimmed" mt={4}>
                Everything you finished looks right, so the problem is probably in the step you’re
                on{resumeAt ? `, ${resumeAt.step.label}` : ''}. Read it again slowly.
              </Text>
            </Paper>
          ) : (
            <Paper bg="gray.0" radius="lg" p="lg">
              <Text fw={600}>
                {good >= 0
                  ? `Unravel back to the end of ${steps[good].step.label}`
                  : 'Unravel back to the beginning'}
              </Text>
              <Text size="sm" c="dimmed" mt={4}>
                We’ll untick {undone.length} step{undone.length > 1 ? 's' : ''} and you’ll pick up
                at {resumeAt?.step.label}.
              </Text>
              <Group gap={6} mt="md">
                {undone.slice(0, 6).map((s) => (
                  <Badge key={s.step.id} variant="default" radius="xl" tt="none" fw={500}>
                    {s.step.label}
                  </Badge>
                ))}
                {undone.length > 6 && (
                  <Text size="xs" c="dimmed">
                    +{undone.length - 6} more
                  </Text>
                )}
              </Group>
            </Paper>
          )}
          <Group justify="space-between" mt="xl">
            <Button variant="subtle" color="gray" radius="xl" onClick={() => setStage(1)}>
              Back
            </Button>
            {undone.length === 0 ? (
              <Button radius="xl" onClick={onRecheckCurrent}>
                Go to {resumeAt?.step.label ?? 'my step'}
              </Button>
            ) : (
              <Button radius="xl" onClick={() => onRewind(good)}>
                Rewind {undone.length} step{undone.length > 1 ? 's' : ''}
              </Button>
            )}
          </Group>
        </>
      )}
    </>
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
