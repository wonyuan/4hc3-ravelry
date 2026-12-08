import { ThemeIcon } from '@mantine/core';
import { IconNeedleThread } from '@tabler/icons-react';
import { Link } from 'react-router';

import { paths } from '@/routes/paths';

export function Logo() {
  return (
    <Link to={paths.home} aria-label="Home" style={{ display: 'flex' }}>
      <ThemeIcon size={32} radius="md" variant="light">
        <IconNeedleThread size={20} stroke={1.8} />
      </ThemeIcon>
    </Link>
  );
}
