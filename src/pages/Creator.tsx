import { useState } from 'react';
import { Button, Group, Stack, Title } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconPlus } from '@tabler/icons-react';

import { SubmissionStats } from '@/components/molecules/SubmissionStats';
import { FeedbackModal } from '@/components/organisms/FeedbackModal';
import { SubmissionModal } from '@/components/organisms/SubmissionModal';
import { SubmissionsPanel } from '@/components/organisms/SubmissionsPanel';
import { SubmissionViewModal } from '@/components/organisms/SubmissionViewModal';
import { useSubmissions } from '@/hooks/useSubmissions';
import type { Submission, SubmissionDraft } from '@/types/submission';

type Wizard = { key: number; resubmitId?: string; initial?: SubmissionDraft };

export function Creator() {
  const { submissions, loading, create, resubmit, archive, archiveAllAccepted } = useSubmissions();

  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizard, setWizard] = useState<Wizard>({ key: 0 });
  const [viewing, setViewing] = useState<Submission | null>(null);
  const [feedbackFor, setFeedbackFor] = useState<Submission | null>(null);

  const openWizard = (from?: Submission) => {
    setWizard((prev) => ({
      key: prev.key + 1,
      resubmitId: from?.id,
      initial: from && {
        fileName: from.fileName,
        coverImage: from.coverImage,
        description: from.description,
        price: from.price,
        details: from.details,
      },
    }));
    setWizardOpen(true);
  };

  const submit = async (draft: SubmissionDraft) => {
    if (wizard.resubmitId) await resubmit(wizard.resubmitId, draft);
    else await create(draft);
    setWizardOpen(false);
    notifications.show({
      title: wizard.resubmitId ? 'Pattern resubmitted' : 'Pattern submitted',
      message: `${draft.details.title} is now in progress.`,
    });
  };

  const moveToHistory = async (submission: Submission) => {
    await archive(submission.id);
    notifications.show({
      title: 'Moved to history',
      message: `${submission.details.title} is now in your history.`,
    });
  };

  const moveAllAccepted = async () => {
    const count = submissions.filter((s) => !s.archived && s.status === 'accepted').length;
    await archiveAllAccepted();
    notifications.show({
      title: 'Moved to history',
      message: `${count} accepted ${count === 1 ? 'pattern is' : 'patterns are'} now in your history.`,
    });
  };

  const startResubmit = (submission: Submission) => {
    setFeedbackFor(null);
    openWizard(submission);
  };

  return (
    <Stack gap="xl">
      <Group justify="space-between" align="center">
        <Title order={1} fz={28}>
          Creator
        </Title>
        <Button
          radius="xl"
          leftSection={<IconPlus size={18} aria-hidden />}
          onClick={() => openWizard()}
        >
          Submit new pattern
        </Button>
      </Group>

      <SubmissionStats submissions={submissions} loading={loading} />

      <SubmissionsPanel
        submissions={submissions}
        loading={loading}
        onView={setViewing}
        onArchive={moveToHistory}
        onArchiveAccepted={moveAllAccepted}
        onFeedback={setFeedbackFor}
      />

      <SubmissionModal
        key={wizard.key}
        opened={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onSubmit={submit}
        initial={wizard.initial}
      />
      <SubmissionViewModal submission={viewing} onClose={() => setViewing(null)} />
      <FeedbackModal
        submission={feedbackFor}
        onClose={() => setFeedbackFor(null)}
        onResubmit={startResubmit}
      />
    </Stack>
  );
}
