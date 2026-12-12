import { Box, Stepper, VisuallyHidden } from '@mantine/core';
import { IconCheck, IconHourglassHigh, IconX } from '@tabler/icons-react';

import { statusLabels } from '@/data/submissionStatus';
import { statusColors } from '@/theme/colors';
import type { SubmissionStatus } from '@/types/submission';

type SubmissionProgressProps = {
  status: SubmissionStatus;
};

/** Paints a reached step in its own colour; upcoming steps keep Mantine's grey outline. */
const paint = (key: keyof typeof statusColors) => {
  const { fill, border, icon } = statusColors[key];
  return {
    color: fill,
    styles: { stepIcon: { backgroundColor: fill, borderColor: border, color: icon } },
  };
};

export function SubmissionProgress({ status }: SubmissionProgressProps) {
  const decided = status === 'accepted' || status === 'rejected';
  const reviewReached = status !== 'submitted';

  // Each stage has a distinct Okabe-Ito colour AND a distinct icon or text label,
  // so no stage relies on colour alone (WCAG 1.4.1).
  return (
    <Box>
      {/* The stepper is visual only; screen readers get the plain-text status. */}
      <VisuallyHidden>Status: {statusLabels[status]}</VisuallyHidden>
      <Stepper active={decided ? 3 : 1} size="xs" iconSize={26} color="gray.7" aria-hidden>
        <Stepper.Step
          label="Submitted"
          completedIcon={<IconCheck size={16} />}
          {...paint('submitted')}
        />
        <Stepper.Step
          label="Under review"
          description={status === 'submitted' ? 'Waiting' : undefined}
          progressIcon={<IconHourglassHigh size={16} />}
          completedIcon={<IconCheck size={16} />}
          {...(reviewReached ? paint('review') : {})}
        />
        <Stepper.Step
          label={decided ? statusLabels[status] : 'Decision'}
          completedIcon={status === 'rejected' ? <IconX size={16} /> : <IconCheck size={16} />}
          {...(decided ? paint(status === 'accepted' ? 'accepted' : 'rejected') : {})}
        />
      </Stepper>
    </Box>
  );
}
