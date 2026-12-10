interface BrowseOptions {
  q?: string;
  category?: string;
}

const browse = ({ q, category }: BrowseOptions = {}) => {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (category) params.append('category', category);
  const query = params.toString();
  return query ? `/patterns?${query}` : '/patterns';
};

export const paths = {
  login: '/login',
  home: '/',
  patterns: '/patterns',
  pattern: (patternId: string) => `/patterns?pattern=${encodeURIComponent(patternId)}`,
  browse,
  search: (q?: string) => browse({ q }),
  projects: '/projects',
  project: (projectId = ':projectId') => `/projects/${projectId}`,
  creator: '/creator',
} as const;
