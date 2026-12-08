import type { ReactNode } from 'react';
import { Paper } from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';

import classes from './FloatingCard.module.css';

interface FloatingCardProps {
  size: number;
  offsetX: number;
  top: number;
  rotate: number;
  delay?: number;
  children?: ReactNode;
}

export function FloatingCard({
  size,
  offsetX,
  top,
  rotate,
  delay = 0,
  children,
}: FloatingCardProps) {
  return (
    <div
      className={classes.root}
      style={{
        width: size,
        height: size,
        top,
        left: `calc(50% + ${offsetX - size / 2}px)`,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <div
        className={classes.float}
        style={{ width: '100%', height: '100%', animationDelay: `${-delay}s` }}
      >
        <Paper className={classes.card} radius="lg" shadow="md">
          {children ?? <IconPhoto size={36} stroke={1.25} />}
        </Paper>
      </div>
    </div>
  );
}
