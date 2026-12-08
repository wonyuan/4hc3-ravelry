import type { Pattern } from '@/types/pattern';

import data from './patterns.json';

export const patterns = data as Pattern[];

export const getPattern = (id: string) => patterns.find((p) => p.id === id);
