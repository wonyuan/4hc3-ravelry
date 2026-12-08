export type Role = 'user' | 'creator';

export interface User {
  id: string;
  name: string;
  username: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}
