import { Button, Group } from '@mantine/core';
import { useNavigate } from 'react-router';

import { TextLink } from '@/components/atoms/TextLink';
import { categories } from '@/data/categories';
import { paths } from '@/routes/paths';

interface CategoryTagsProps {
  /** Chip colours, cycled in order. */
  colors?: string[];
}

export function CategoryTags({ colors }: CategoryTagsProps) {
  const navigate = useNavigate();

  return (
    <Group gap={6} justify="space-between" wrap="nowrap">
      {categories.map((category, i) => (
        <Button
          key={category}
          variant={colors ? 'filled' : 'default'}
          color={colors?.[i % colors.length]}
          autoContrast
          radius="xl"
          size="xs"
          fw={500}
          onClick={() => navigate(paths.browse({ category }))}
        >
          {category}
        </Button>
      ))}
      <TextLink to={paths.patterns}>More</TextLink>
    </Group>
  );
}
