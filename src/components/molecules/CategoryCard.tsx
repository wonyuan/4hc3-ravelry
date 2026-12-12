import { Image, Paper, Text } from '@mantine/core';

import classes from './CategoryCard.module.css';

interface CategoryCardProps {
  name: string;
  image: string;
}

export function CategoryCard({ name, image }: CategoryCardProps) {
  return (
    <Paper withBorder radius="lg" className={classes.card}>
      <Image src={image} alt="" className={classes.photo} fit="cover" />
      <Text fw={700} size="sm" px={14} pt={10} pb={12}>
        {name}
      </Text>
    </Paper>
  );
}
