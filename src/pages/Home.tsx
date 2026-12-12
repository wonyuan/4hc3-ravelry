import type { ReactNode } from 'react';
import { Group, SimpleGrid, Stack, Title } from '@mantine/core';

import { TextLink } from '@/components/atoms/TextLink';
import { CategoryCard } from '@/components/molecules/CategoryCard';
import { ResumeProjectCard } from '@/components/molecules/ResumeProjectCard';
import { Hero } from '@/components/organisms/Hero';
import { PatternGrid } from '@/components/organisms/PatternGrid';
import { categories } from '@/data/categories';
import { getPattern, patterns } from '@/data/patterns';
import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';

const trending = [...patterns].sort((a, b) => b.projectCount - a.projectCount).slice(0, 4);

// category cards.
const categorySample = categories
  .flatMap((name) => {
    const cover = patterns
      .filter((p) => p.category === name)
      .sort((a, b) => b.projectCount - a.projectCount)[0];
    return cover ? [{ name, image: cover.image }] : [];
  })
  .slice(0, 4);

function Section({
  title,
  link,
  children,
  mt,
}: {
  title: string;
  link?: ReactNode;
  children: ReactNode;
  mt?: number;
}) {
  return (
    <Stack gap="lg" mt={mt}>
      <Group justify="space-between" align="baseline">
        <Title order={2} fz={22}>
          {title}
        </Title>
        {link}
      </Group>
      {children}
    </Stack>
  );
}

export function Home() {
  const { projects, ownedPatternIds } = useSession();

  // Patterns you don't own yet, in the crafts you've been making, best rated first.
  const crafts = new Set(projects.map((p) => getPattern(p.patternId)?.craft).filter(Boolean));
  const forYou = [...patterns]
    .sort(
      (a, b) =>
        Number(ownedPatternIds.includes(a.id)) - Number(ownedPatternIds.includes(b.id)) ||
        Number(crafts.has(b.craft)) - Number(crafts.has(a.craft)) ||
        b.rating - a.rating,
    )
    .slice(0, 4);

  const resume = [...projects]
    .filter((p) => p.status === 'in-progress')
    .sort((a, b) => b.lastWorkedAt.localeCompare(a.lastWorkedAt))
    .map((project) => ({ project, pattern: getPattern(project.patternId) }))
    .find((item) => item.pattern);

  return (
    <Stack gap={40} pb={80}>
      <Hero />

      {resume?.pattern && (
        <Section
          title="Pick up where you left off ~"
          link={<TextLink to={paths.projects}>My projects</TextLink>}
        >
          <ResumeProjectCard project={resume.project} pattern={resume.pattern} />
        </Section>
      )}

      <Section
        title="Browse by category"
        link={<TextLink to={paths.patterns}>All patterns</TextLink>}
      >
        <SimpleGrid cols={4} spacing="lg">
          {categorySample.map((c) => (
            <CategoryCard key={c.name} name={c.name} image={c.image} />
          ))}
        </SimpleGrid>
      </Section>

      <Section title="Trending now">
        <PatternGrid patterns={trending} />
      </Section>

      <Section title="For you" mt={-16}>
        <PatternGrid patterns={forYou} />
      </Section>
    </Stack>
  );
}
