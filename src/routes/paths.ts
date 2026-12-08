export const paths = {
  login: '/login',
  home: '/',
  search: (query?: string) => (query ? `/search?q=${encodeURIComponent(query)}` : '/search'),
  patterns: '/patterns',
  projects: '/projects',
  project: (projectId = ':projectId') => `/projects/${projectId}`,
} as const;
