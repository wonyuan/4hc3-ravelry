import { useMemo, useState } from 'react';
import { Box, Group, MultiSelect, Pagination, Select, Stack, Title } from '@mantine/core';

import { SearchBar } from '@/components/molecules/SearchBar';
import { PatternGrid } from '@/components/organisms/PatternGrid';
import { categories } from '@/data/categories';
import { patterns } from '@/data/patterns';
import type { Pattern } from '@/types/pattern';

import classes from './Patterns.module.css';

const PAGE_SIZE = 12;

const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Top rated' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
];

const sorters: Record<string, (a: Pattern, b: Pattern) => number> = {
  popular: (a, b) => b.projectCount - a.projectCount,
  rating: (a, b) => b.rating - a.rating,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
};

const defaults = {
  categories: [] as string[],
  skill: null,
  sort: 'popular',
};

export function Patterns() {
  const [selectedCategories, setSelectedCategories] = useState(defaults.categories);
  const [skill, setSkill] = useState<string | null>(defaults.skill);
  const [sort, setSort] = useState(defaults.sort);
  const [page, setPage] = useState(1);

  const results = useMemo(
    () =>
      patterns
        .filter((p) => selectedCategories.length === 0 || selectedCategories.includes(p.category))
        .filter((p) => !skill || p.difficulty === skill)
        .sort(sorters[sort]),
    [selectedCategories, skill, sort],
  );

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const pageResults = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const changeCategories = (value: string[]) => {
    setSelectedCategories(value);
    setPage(1);
  };

  const changeSkill = (value: string | null) => {
    setSkill(value);
    setPage(1);
  };

  const changeSort = (value: string | null) => {
    setSort(value ?? defaults.sort);
    setPage(1);
  };

  const changePage = (value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSelectedCategories(defaults.categories);
    setSkill(defaults.skill);
    setSort(defaults.sort);
    setPage(1);
  };

  return (
    <Stack gap="lg">
      <Stack gap="sm" mt={-32} pt="md" pb="md" className={classes.sticky}>
        <Title order={1} fz={28}>
          Patterns
        </Title>

        <Group justify="space-between" wrap="nowrap">
          <Box w={520}>
            <SearchBar size="sm" />
          </Box>
          <Group gap="sm" wrap="nowrap">
            <MultiSelect
              placeholder={selectedCategories.length ? undefined : 'All categories'}
              data={categories}
              value={selectedCategories}
              onChange={changeCategories}
              clearable
              radius="xl"
              w={170}
            />
            <Select
              placeholder="Any skill level"
              data={['Beginner', 'Intermediate', 'Advanced']}
              value={skill}
              onChange={changeSkill}
              clearable
              radius="xl"
              w={170}
            />
            <Select
              aria-label="Sort by"
              data={sortOptions}
              value={sort}
              onChange={changeSort}
              allowDeselect={false}
              radius="xl"
              w={190}
            />
          </Group>
        </Group>
      </Stack>

      <PatternGrid patterns={pageResults} onClearFilters={clearFilters} />

      {results.length > 0 && (
        <Group justify="center" mt="md" mb="xl">
          <Pagination total={pageCount} value={page} onChange={changePage} radius="xl" withEdges />
        </Group>
      )}
    </Stack>
  );
}
