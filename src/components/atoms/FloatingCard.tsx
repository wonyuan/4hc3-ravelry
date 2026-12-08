import { Image, Paper, UnstyledButton } from '@mantine/core';

import classes from './FloatingCard.module.css';

interface FloatingCardProps {
  image: string;
  alt: string;
  size: number;
  offsetX: number;
  top: number;
  rotate: number;
  onClick?: () => void;
}

export function FloatingCard({
  image,
  alt,
  size,
  offsetX,
  top,
  rotate,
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
      <Paper className={classes.card} radius="lg" shadow="md">
        <Image src={image} alt={alt} w="100%" h="100%" fit="cover" />
      </Paper>
    </UnstyledButton>
  );
}
