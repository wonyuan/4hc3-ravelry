export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  avatarUrl?: string;
  ownedPatternIds: string[];
}

export type UserRole = 'crafter' | 'creator';
