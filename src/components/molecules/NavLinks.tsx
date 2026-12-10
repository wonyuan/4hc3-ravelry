import { Group, Tooltip } from '@mantine/core';
import { Link, useLocation } from 'react-router';

import { paths } from '@/routes/paths';

import classes from './NavLinks.module.css';

interface NavItem {
  label: string;
  to?: string;
  match?: (pathname: string) => boolean;
  disabled?: boolean;
}

const items: NavItem[] = [
  { label: 'Home', to: paths.home, match: (p) => p === paths.home },
  {
    label: 'Patterns',
    to: paths.patterns,
    match: (p) => p.startsWith(paths.patterns),
  },
  { label: 'Projects', to: paths.projects, match: (p) => p.startsWith(paths.projects) },
  { label: 'Creator', to: paths.creator, match: (p) => p.startsWith(paths.creator) },
  { label: 'Community', disabled: true },
];

export function NavLinks() {
  const { pathname } = useLocation();

  return (
    <Group component="nav" gap={4} wrap="nowrap" aria-label="Main">
      {items.map((item) => {
        if (item.disabled || !item.to) {
          return (
            <Tooltip key={item.label} label="Out of scope" withArrow openDelay={150}>
              <span className={classes.link} data-disabled aria-disabled="true">
                {item.label}
              </span>
            </Tooltip>
          );
        }

        const active = item.match?.(pathname) ?? false;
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
