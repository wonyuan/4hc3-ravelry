import autofill from '@/data/autofill.json';
import seed from '@/data/submissions.json';
import type { Submission, SubmissionDetails, SubmissionDraft } from '@/types/submission';

/**
 * Mock submissions API. Data lives in memory for the session: it survives
 * navigating between pages and resets on a full page refresh.
 */
let store = structuredClone(seed) as Submission[];

const respond = <T>(value: T, delay = 600) =>
  new Promise<T>((resolve) => window.setTimeout(() => resolve(structuredClone(value)), delay));

const today = () => new Date().toISOString().slice(0, 10);

export const fetchSubmissions = () => respond(store);

/** Pretends to read the uploaded PDF by picking one of the mock patterns at random. */
export const extractPatternDetails = () => {
  const options = autofill as SubmissionDetails[];
  return respond(options[Math.floor(Math.random() * options.length)], 900);
};

/** Mock price suggestion: a random $4–$12, in $0.50 steps. */
export const suggestPrice = () => 4 + Math.floor(Math.random() * 17) * 0.5;

export const createSubmission = (draft: SubmissionDraft) => {
  store = [
    {
      ...draft,
      id: `sub-${Date.now()}`,
      status: 'submitted',
      submittedAt: today(),
      archived: false,
    },
    ...store,
  ];
  return respond(store, 300);
};

export const resubmitSubmission = (id: string, draft: SubmissionDraft) => {
  store = store.map((s) =>
    s.id === id
      ? { ...s, ...draft, status: 'submitted', submittedAt: today(), feedback: undefined }
      : s,
  );
  return respond(store, 300);
};

/** Moves every accepted, not-yet-archived submission to history. */
export const archiveAccepted = () => {
  store = store.map((s) => (s.status === 'accepted' ? { ...s, archived: true } : s));
  return respond(store, 300);
};

export const archiveSubmission = (id: string) => {
  store = store.map((s) => (s.id === id ? { ...s, archived: true } : s));
  return respond(store, 300);
};
