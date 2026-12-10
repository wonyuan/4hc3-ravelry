import type { Craft } from '@/types/pattern';
import type { SubmissionStatus } from '@/types/submission';

export const craftLabels: Record<Craft, string> = { knitting: 'Knitting', crochet: 'Crochet' };

export const formatPrice = (price: number) => (price === 0 ? 'Free' : `$${price.toFixed(2)}`);

export const statusLabels: Record<SubmissionStatus, string> = {
  submitted: 'Submitted, waiting for review',
  'under-review': 'Under review',
  accepted: 'Accepted',
  rejected: 'Rejected',
};
