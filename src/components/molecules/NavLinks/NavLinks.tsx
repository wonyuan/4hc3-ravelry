import { Badge, Group } from '@mantine/core';
import { Link, useLocation } from 'react-router';

import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';

import classes from './NavLinks.module.css';

interface NavItem {
  label: string;
  to: string;
  match: (pathname: string) => boolean;
  creatorOnly?: boolean;
}

const items: NavItem[] = [
  { label: 'Home', to: paths.home, match: (p) => p === paths.home },
  {
    label: 'Patterns',
    to: paths.search(),
    match: (p) => p.startsWith('/search') || p.startsWith('/patterns'),
  },
  { label: 'Community', to: paths.community, match: (p) => p.startsWith(paths.community) },
  { label: 'Projects', to: paths.projects, match: (p) => p.startsWith(paths.projects) },
  {
    label: 'Creator',
    to: paths.creator,
    match: (p) => p.startsWith(paths.creator),
    creatorOnly: true,
  },
];

export function NavLinks() {
  const { pathname } = useLocation();
  const { isCreator } = useSession();

  return (
    <Group component="nav" gap={4} wrap="nowrap" aria-label="Main">
      {items
        .filter((item) => !item.creatorOnly || isCreator)
        .map((item) => {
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
              {item.creatorOnly && (
                <Badge size="xs" variant="light" ml={6}>
                  Pro
                </Badge>
              )}
            </Link>
          );
        })}
    </Group>
  );
}
