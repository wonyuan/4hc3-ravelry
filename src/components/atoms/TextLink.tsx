import type { ReactNode } from 'react';
import { Anchor } from '@mantine/core';
import { Link } from 'react-router';

import classes from './TextLink.module.css';

interface TextLinkProps {
  to: string;
  children: ReactNode;
}

export function TextLink({ to, children }: TextLinkProps) {
  return (
    <Anchor component={Link} to={to} size="xs" fw={600} underline="always" className={classes.link}>
      {children}
    </Anchor>
  );
}
