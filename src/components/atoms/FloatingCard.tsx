import { Image, Paper, Text, UnstyledButton } from '@mantine/core';

import classes from './FloatingCard.module.css';

interface FloatingCardProps {
  image: string;
  alt: string;
  size: number;
  offsetX: number;
  top: number;
  rotate: number;
  /** Paper colour of the post-it note. */
  color?: string;
  onClick?: () => void;
}

export function FloatingCard({
  image,
  alt,
  size,
  offsetX,
  top,
  rotate,
  color = '#fff3b8',
  onClick,
}: FloatingCardProps) {
  return (
    <UnstyledButton
      className={classes.root}
      onClick={onClick}
      aria-label={`View ${alt}`}
      style={{
        width: size,
        height: size,
        top,
        left: `calc(50% + ${offsetX - size / 2}px)`,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <Paper className={classes.note} radius={0} style={{ backgroundColor: color }}>
        <span className={classes.tape} aria-hidden />
        <Image src={image} alt="" className={classes.photo} fit="cover" />
        <Text className={classes.caption} size="xs" fw={600} lineClamp={1}>
          {alt}
        </Text>
      </Paper>
    </UnstyledButton>
  );
}
