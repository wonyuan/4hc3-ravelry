import { Text, Title } from '@mantine/core';

import { FloatingCard } from '@/components/atoms/FloatingCard';
import { CategoryTags } from '@/components/molecules/CategoryTags';
import { SearchBar } from '@/components/molecules/SearchBar';
import { patterns } from '@/data/patterns';
import { usePatternModal } from '@/hooks/usePatternModal';

import classes from './Hero.module.css';

const ARC = { radius: 600, centerY: 697, cardSize: 150 };
const angles = [-50, -30, -10, 10, 30, 50];

// colours
const noteColors = ['#e5e0ca', '#dfc7b0'];
const categoryColors = ['#a2b8995f', '#dfc7b0'];

const cards = angles.map((deg) => {
  const rad = (deg * Math.PI) / 180;
  return {
    offsetX: Math.round(ARC.radius * Math.sin(rad)),
    top: Math.round(ARC.centerY - ARC.radius * Math.cos(rad) - ARC.cardSize / 2),
    size: ARC.cardSize,
    rotate: deg,
  };
});

export function Hero() {
  const { open } = usePatternModal();

  return (
    <section className={classes.root}>
      {cards.map((card, i) => {
        const pattern = patterns[i % patterns.length];
        return (
          <FloatingCard
            key={pattern.id}
            image={pattern.image}
            alt={pattern.title}
            color={noteColors[i % noteColors.length]}
            onClick={() => open(pattern.id)}
            {...card}
          />
        );
      })}

      <div className={classes.content}>
        <Text className={classes.title} fz={48} lh={1}>
          Ravelry
        </Text>
        <Title order={1} fz={18} lh={1.25}>
          Discover patterns from 600+ creators
        </Title>
        <div className={classes.search}>
          <SearchBar />
          <CategoryTags colors={categoryColors} />
        </div>
      </div>
    </section>
  );
}
