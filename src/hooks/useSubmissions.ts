import { useEffect, useState } from 'react';

import {
  archiveAccepted,
  archiveSubmission,
  createSubmission,
  fetchSubmissions,
  resubmitSubmission,
} from '@/api/submissions';
import type { Submission, SubmissionDraft } from '@/types/submission';

export function useSubmissions() {
  const [submissions, setSubmissions] = useState<Submission[] | null>(null);

  useEffect(() => {
    let active = true;
    fetchSubmissions().then((data) => {
      if (active) setSubmissions(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return {
    submissions: submissions ?? [],
    loading: submissions === null,
    create: async (draft: SubmissionDraft) => setSubmissions(await createSubmission(draft)),
    resubmit: async (id: string, draft: SubmissionDraft) =>
      setSubmissions(await resubmitSubmission(id, draft)),
    archive: async (id: string) => setSubmissions(await archiveSubmission(id)),
    archiveAllAccepted: async () => setSubmissions(await archiveAccepted()),
  };
}
