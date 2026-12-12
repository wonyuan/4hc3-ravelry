import type { Craft, Difficulty, YarnWeight } from '@/types/pattern';

export type SubmissionStatus = 'submitted' | 'under-review' | 'accepted' | 'rejected';

/** Fields "read" from an uploaded pattern PDF. */
export interface SubmissionDetails {
  title: string;
  craft: Craft;
  difficulty: Difficulty;
  patternType: string;
  needleSize: string;
  yarnAmount: string;
  yarnWeight: YarnWeight;
  yarn: string;
  fiberContent: string;
  sizes: string[];
  languages: string[];
}

export interface SubmissionFeedback {
  reviewer: string;
  reviewedAt: string;
  summary: string;
  issues: string[];
}

/** What the submission form produces. */
export interface SubmissionDraft {
  fileName: string;
  /** Mock cover image file name; shown as a placeholder. */
  coverImage: string;
  description: string;
  /** CAD; 0 means free. */
  price: number;
  details: SubmissionDetails;
}

export interface Submission extends SubmissionDraft {
  id: string;
  status: SubmissionStatus;
  submittedAt: string;
  archived: boolean;
  /** Published pattern, once accepted. */
  patternId?: string;
  feedback?: SubmissionFeedback;
}
