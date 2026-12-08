import { Button, Group } from '@mantine/core';
import { useNavigate } from 'react-router';

import { categories } from '@/data/categories';
import { paths } from '@/routes/paths';

export function CategoryTags() {
  const navigate = useNavigate();

  return (
    <Group gap={6} justify="space-between" wrap="nowrap">
      {categories.map((category) => (
        <Button
          key={category}
          variant="default"
          radius="xl"
          size="xs"
          fw={500}
          onClick={() => navigate(paths.browse({ category }))}
        >
          {category}
        </Button>
      ))}
      <Button variant="subtle" radius="xl" size="xs" onClick={() => navigate(paths.patterns)}>
        More
      </Button>
    </Group>
  );
}
