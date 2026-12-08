import { Navigate, useLocation } from 'react-router';

import { paths } from '@/routes/paths';

export function RedirectToPatterns() {
  const { search } = useLocation();
  return <Navigate to={`${paths.patterns}${search}`} replace />;
}
