import { Title } from '@mantine/core';

import { FloatingCard } from '@/components/atoms/FloatingCard';
import { CategoryTags } from '@/components/molecules/CategoryTags';
import { SearchBar } from '@/components/molecules/SearchBar';

import classes from './Hero.module.css';

const cards = [
  { offsetX: -480, top: 236, size: 168, rotate: -16, delay: 0 },
  { offsetX: -330, top: 52, size: 148, rotate: 11, delay: 1.1 },
  { offsetX: -130, top: 24, size: 140, rotate: -4, delay: 2.3 },
  { offsetX: 130, top: 24, size: 140, rotate: 5, delay: 0.6 },
  { offsetX: 330, top: 52, size: 148, rotate: -11, delay: 1.7 },
  { offsetX: 480, top: 236, size: 168, rotate: 16, delay: 2.9 },
];

export function Hero() {
  return (
    <section className={classes.root}>
      {cards.map((card, i) => (
        <FloatingCard key={i} {...card} />
      ))}

      <div className={classes.content}>
        <Title order={1} fz={34} lh={1.25}>
          Discover patterns
          <br />
          from 600+ creators
        </Title>
        <div className={classes.search}>
          <SearchBar />
          <CategoryTags />
        </div>
      </div>
    </section>
  );
}
