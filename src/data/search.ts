import type { Pattern } from '@/types/pattern';

const searchableText = (p: Pattern) =>
  [
    p.title,
    p.designer.name,
    p.designer.username,
    p.category,
    p.craft,
    p.yarn,
    p.yarnWeight,
    p.difficulty,
    p.description,
    ...p.techniques,
  ]
    .join(' ')
    .toLowerCase();

export const matchesSearch = (pattern: Pattern, query: string) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const text = searchableText(pattern);
  return words.every((word) => text.includes(word) || text.includes(word.replace(/s$/, '')));
};
