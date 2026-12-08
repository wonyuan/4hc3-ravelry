import { Navigate, Outlet } from 'react-router';

import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';

export function RequireCreator() {
  const { isCreator } = useSession();
  if (!isCreator) return <Navigate to={paths.home} replace />;
  return <Outlet />;
}
