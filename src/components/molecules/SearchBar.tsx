import { useState, type FormEvent } from 'react';
import { ActionIcon, TextInput } from '@mantine/core';
import { IconArrowRight, IconSearch } from '@tabler/icons-react';
import { useNavigate } from 'react-router';

import { paths } from '@/routes/paths';

interface SearchBarProps {
  size?: 'sm' | 'md';
  initialQuery?: string;
}

export function SearchBar({ size = 'md', initialQuery = '' }: SearchBarProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    navigate(paths.search(query.trim()));
  };

  return (
    <form onSubmit={handleSubmit} style={{ width: '100%' }} role="search">
      <TextInput
        aria-label="Search patterns, yarn or designers"
        placeholder="Search patterns, yarn or designers"
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        size={size}
        radius="xl"
        leftSection={<IconSearch size={18} stroke={1.75} />}
        rightSection={
          <ActionIcon type="submit" radius="xl" size={size === 'sm' ? 28 : 32} aria-label="Search">
            <IconArrowRight size={16} stroke={2} />
          </ActionIcon>
        }
        styles={size === 'md' ? { input: { boxShadow: 'var(--mantine-shadow-sm)' } } : undefined}
      />
    </form>
  );
}
