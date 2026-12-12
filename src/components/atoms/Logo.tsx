import { Link } from 'react-router';

import { paths } from '@/routes/paths';

export function Logo() {
  return (
    <Link to={paths.home} aria-label="Home" style={{ display: 'flex' }}>
      <img src="/logo.svg" alt="Ravelry" height={32} style={{ width: 'auto' }} />
    </Link>
  );
}
