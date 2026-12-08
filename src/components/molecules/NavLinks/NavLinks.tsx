import { Group } from '@mantine/core';
import { Link, useLocation } from 'react-router';

import { paths } from '@/routes/paths';

import classes from './NavLinks.module.css';

interface NavItem {
  label: string;
  to: string;
  match: (pathname: string) => boolean;
}

const items: NavItem[] = [
  { label: 'Home', to: paths.home, match: (p) => p === paths.home },
  {
    label: 'Marketplace',
    to: paths.marketplace,
    match: (p) => p.startsWith(paths.marketplace) || p.startsWith(paths.search()),
  },
  { label: 'Projects', to: paths.projects, match: (p) => p.startsWith(paths.projects) },
];

export function NavLinks() {
  const { pathname } = useLocation();

  return (
    <Group component="nav" gap={4} wrap="nowrap" aria-label="Main">
      {items.map((item) => {
        const active = item.match(pathname);
        return (
          <Link
            key={item.label}
            to={item.to}
            className={classes.link}
            data-active={active || undefined}
            aria-current={active ? 'page' : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </Group>
  );
}
