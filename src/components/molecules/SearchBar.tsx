import { useState, type FormEvent } from 'react';
import { Button, TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { useNavigate } from 'react-router';

import { paths } from '@/routes/paths';

export function SearchBar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed) navigate(paths.search(trimmed));
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%' }} role="search">
      <TextInput
        aria-label="Search patterns, yarn or designers"
        placeholder="Search patterns, yarn or designers"
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        size="md"
        radius="xl"
        leftSection={<IconSearch size={18} stroke={1.75} />}
        rightSectionWidth={96}
        rightSection={
          <Button type="submit" radius="xl" size="xs" px="md">
            Search
          </Button>
        }
        styles={{ input: { boxShadow: 'var(--mantine-shadow-sm)' } }}
      />
    </form>
  );
}
