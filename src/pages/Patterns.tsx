import {
  Box,
  Button,
  Group,
  MultiSelect,
  Pagination,
  Select,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useSearchParams } from 'react-router';

import { SearchBar } from '@/components/molecules/SearchBar';
import { PatternGrid } from '@/components/organisms/PatternGrid';
import { categories } from '@/data/categories';
import { patterns } from '@/data/patterns';
import { matchesSearch } from '@/data/search';
import { useMockLoading } from '@/hooks/useMockLoading';
import type { Pattern } from '@/types/pattern';

import classes from './Patterns.module.css';

const PAGE_SIZE = 12;
const DEFAULT_SORT = 'popular';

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

export function Patterns() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const selectedCategories = params.getAll('category');
  const skill = params.get('skill');
  const sort = params.get('sort') ?? DEFAULT_SORT;
  const page = Number(params.get('page') ?? 1);

  const loading = useMockLoading(
    [query, selectedCategories.join(','), skill, sort, page].join('|'),
  );

  const results = patterns
    .filter((p) => matchesSearch(p, query))
    .filter((p) => selectedCategories.length === 0 || selectedCategories.includes(p.category))
    .filter((p) => !skill || p.difficulty === skill)
    .sort(sorters[sort] ?? sorters[DEFAULT_SORT]);

  const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const pageResults = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const update = (change: (next: URLSearchParams) => void) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        change(next);
        return next;
      },
      { replace: true },
    );

  const changeCategories = (value: string[]) =>
    update((next) => {
      next.delete('category');
      value.forEach((c) => next.append('category', c));
      next.delete('page');
    });

  const changeSkill = (value: string | null) =>
    update((next) => {
      if (value) next.set('skill', value);
      else next.delete('skill');
      next.delete('page');
    });

  const changeSort = (value: string | null) =>
    update((next) => {
      if (value && value !== DEFAULT_SORT) next.set('sort', value);
      else next.delete('sort');
      next.delete('page');
    });

  const changePage = (value: number) => {
    update((next) => {
      if (value > 1) next.set('page', String(value));
      else next.delete('page');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearSearch = () => update((next) => next.delete('q'));

  const clearAll = () =>
    update((next) => {
      ['q', 'category', 'skill', 'sort', 'page'].forEach((key) => next.delete(key));
    });

  return (
    <Stack gap="lg">
      <Stack gap="sm" mt={-32} pt="md" pb="md" className={classes.sticky}>
        <Title order={1} fz={28}>
          Patterns
        </Title>

        <Group justify="space-between" wrap="nowrap">
          <Box w={520}>
            <SearchBar key={query} size="sm" initialQuery={query} />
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
              renderPill={({ option }) =>
                option.value === selectedCategories[0] ? (
                  <Text size="sm" truncate="end" maw={96} title={selectedCategories.join(', ')}>
                    {selectedCategories.join(', ')}
                  </Text>
                ) : null
              }
              styles={{
                pillsList: { flexWrap: 'nowrap', overflow: 'hidden' },
                inputField: selectedCategories.length
                  ? { width: 0, minWidth: 0, flex: 0 }
                  : undefined,
              }}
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

      {query && (
        <Group gap="xs" mt={-8}>
          <Text size="sm" c="dimmed">
            Results for <b>“{query}”</b>
          </Text>
          <Button variant="subtle" size="compact-xs" radius="xl" onClick={clearSearch}>
            Clear search
          </Button>
        </Group>
      )}

      <PatternGrid
        patterns={pageResults}
        loading={loading}
        emptyTitle={query ? `No patterns match “${query}”` : undefined}
        onClearFilters={clearAll}
      />

      {!loading && results.length > 0 && (
        <Group justify="center" mt="md" mb="xl">
          <Pagination total={pageCount} value={page} onChange={changePage} radius="xl" withEdges />
        </Group>
      )}
    </Stack>
  );
}
