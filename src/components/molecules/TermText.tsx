import { Fragment, useMemo } from 'react';
import { Popover, Text, UnstyledButton } from '@mantine/core';

import type { Term } from '@/types/pattern';

import classes from './TermText.module.css';

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

interface TermTextProps {
  text: string;
  terms: Term[];
}

export function TermText({ text, terms }: TermTextProps) {
  const { regex, lookup } = useMemo(() => {
    const unique = [...new Map(terms.map((t) => [t.term.toLowerCase(), t])).values()];
    const sorted = unique.sort((a, b) => b.term.length - a.term.length);
    return {
      regex: sorted.length
        ? new RegExp(`\\b(${sorted.map((t) => escape(t.term)).join('|')})\\b`, 'gi')
        : null,
      lookup: new Map(unique.map((t) => [t.term.toLowerCase(), t])),
    };
  }, [terms]);

  if (!regex) return text;

  return text.split(regex).map((part, i) => {
    const term = i % 2 === 1 ? lookup.get(part.toLowerCase()) : undefined;
    if (!term) return <Fragment key={i}>{part}</Fragment>;
    return <TermPopover key={i} term={term} label={part} />;
  });
}

export function TermPopover({ term, label }: { term: Term; label: string }) {
  return (
    <Popover width={300} position="top" withArrow shadow="md" radius="md">
      <Popover.Target>
        <UnstyledButton
          component="span"
          className={classes.term}
          aria-label={`${label}: what does it mean?`}
          onClick={(e) => e.stopPropagation()}
        >
          {label}
        </UnstyledButton>
      </Popover.Target>
      <Popover.Dropdown onClick={(e) => e.stopPropagation()}>
        <Text fw={700} size="lg" lh={1.2}>
          {term.term}
        </Text>
        <Text size="sm" fw={600} c="dimmed" mb={6}>
          {term.meaning}
        </Text>
        <Text size="sm">{term.howTo}</Text>
      </Popover.Dropdown>
    </Popover>
  );
}
