// Single source of truth for URLs. Use these instead of hard-coded strings.
export const paths = {
  login: '/login',
  home: '/',
  projects: '/projects',
  project: (projectId = ':projectId') => `/projects/${projectId}`,
} as const;
