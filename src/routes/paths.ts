export const paths = {
  login: '/login',
  home: '/',

  search: (query?: string) => (query ? `/search?q=${encodeURIComponent(query)}` : '/search'),
  pattern: (patternId = ':patternId') => `/patterns/${patternId}`,

  community: '/community',
  thread: (threadId = ':threadId') => `/community/threads/${threadId}`,
  chats: '/community/chats',
  chat: (chatId = ':chatId') => `/community/chats/${chatId}`,

  projects: '/projects',
  project: (projectId = ':projectId') => `/projects/${projectId}`,

  profile: '/profile',

  creator: '/creator',
  submitPattern: '/creator/submit',
  submissions: '/creator/submissions',
  submission: (submissionId = ':submissionId') => `/creator/submissions/${submissionId}`,
} as const;
