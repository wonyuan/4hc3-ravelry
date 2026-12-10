import { Fragment } from 'react';
import { Badge, Button, Checkbox, Group, Paper, Stack, Text, Title } from '@mantine/core';
import { IconCheck } from '@tabler/icons-react';

import { TermPopover, TermText } from '@/components/molecules/TermText';
import { STEPS_TOP_ID, stepAnchor, type getProgress } from '@/data/progress';
import type { Pattern } from '@/types/pattern';
import type { Project } from '@/types/project';

import classes from './PatternSteps.module.css';

interface PatternStepsProps {
  pattern: Pattern;
  project: Project;
  progress: ReturnType<typeof getProgress>;
  onToggle: (index: number, checked: boolean) => void;
  onFinish: () => void;
}

export function PatternSteps({
  pattern,
  project,
  progress,
  onToggle,
  onFinish,
}: PatternStepsProps) {
  const { steps, done, current, finishedCount, total } = progress;
  const finished = project.status === 'finished';
  const allDone = finishedCount === total;
  const terms = [...new Map(pattern.terms.map((t) => [t.term, t])).values()];

  return (
    <Stack gap="xl" id={STEPS_TOP_ID} style={{ scrollMarginTop: 160 }}>
      <div>
        <Title order={2} fz={22}>
          Pattern instructions
        </Title>
        <Text size="sm" c="dimmed" mt={6}>
          Tick the last step you finished. Tap a highlighted stitch to see what it means.
        </Text>
      </div>

      {project.notes && (
        <Paper bg="gray.0" radius="lg" p="lg">
          <Text fw={700} size="sm" mb={6}>
            Your notes
          </Text>
          <Text size="sm">{project.notes}</Text>
        </Paper>
      )}

      {terms.length > 0 && (
        <Paper bg="gray.0" radius="lg" p="lg">
          <Text fw={700} size="sm" mb={10}>
            Abbreviations
          </Text>
          <Group gap="xl" style={{ rowGap: 10 }}>
            {terms.map((term) => (
              <Text key={term.term} size="sm">
                <b>
                  <TermPopover term={term} label={term.term} />
                </b>{' '}
                <Text span c="dimmed" size="sm">
                  {term.meaning.toLowerCase()}
                </Text>
              </Text>
            ))}
          </Group>
        </Paper>
      )}

      <Stack gap={6}>
        {pattern.sections.map((section) => (
          <Fragment key={section.id}>
            <Text fw={700} size="lg" mt="xl" mb="xs">
              {section.title}
            </Text>
            {section.steps.map((step) => {
              const flat = steps.find((s) => s.step.id === step.id)!;
              const isDone = done.has(step.id);
              const isCurrent = !finished && current?.step.id === step.id;
              return (
                <div
                  key={step.id}
                  id={stepAnchor(step.id)}
                  className={classes.step}
                  data-current={isCurrent || undefined}
                  data-done={isDone || undefined}
                >
                  <Checkbox
                    mt={3}
                    radius="sm"
                    checked={isDone}
                    onChange={(e) => onToggle(flat.index, e.currentTarget.checked)}
                    aria-label={`Finished ${step.label}`}
                    disabled={finished}
                  />
                  <div className={classes.text}>
                    <b>{step.label}:</b> <TermText text={step.text} terms={pattern.terms} />
                  </div>
                  {isCurrent && (
                    <Badge size="sm" variant="filled" radius="xl" mt={3} className={classes.here}>
                      You are here
                    </Badge>
                  )}
                </div>
              );
            })}
          </Fragment>
        ))}
      </Stack>

      {!finished && (
        <Paper withBorder radius="lg" p="xl" mt="xl">
          <Group justify="space-between">
            <div>
              <Text fw={700}>{allDone ? 'All steps done!' : 'Finish project'}</Text>
              <Text size="sm" c="dimmed">
                {allDone
                  ? 'Add a photo and a rating to wrap it up.'
                  : `Tick every step to finish. ${total - finishedCount} to go.`}
              </Text>
            </div>
            <Button
              radius="xl"
              color="teal"
              leftSection={<IconCheck size={16} />}
              disabled={!allDone}
              onClick={onFinish}
            >
              Finish project
            </Button>
          </Group>
        </Paper>
      )}
    </Stack>
  );
}
