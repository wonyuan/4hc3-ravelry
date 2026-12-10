import { useState } from 'react';
import {
  Button,
  Checkbox,
  CloseButton,
  Group,
  Image,
  Modal,
  Paper,
  Rating,
  ScrollArea,
  Select,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useNavigate } from 'react-router';

import { getPattern } from '@/data/patterns';
import { usePatternModal } from '@/hooks/usePatternModal';
import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';
import type { Pattern } from '@/types/pattern';

const PHOTO_HEIGHT = 420;
const BUTTON_HEIGHT = 44;
const GAP = 12;
const COLUMN_HEIGHT = PHOTO_HEIGHT + GAP + BUTTON_HEIGHT;

const formatPrice = (price: number) => (price === 0 ? 'Free' : `$${price.toFixed(2)}`);

export function PatternModal() {
  const { patternId, close } = usePatternModal();
  const pattern = patternId ? getPattern(patternId) : undefined;
  const [shown, setShown] = useState(pattern);
  if (pattern && pattern !== shown) setShown(pattern);

  return (
    <Modal
      opened={Boolean(pattern)}
      onClose={close}
      size={900}
      radius="lg"
      padding="xl"
      centered
      withCloseButton={false}
      overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
    >
      {shown && <PatternDetails key={shown.id} pattern={shown} onClose={close} />}
    </Modal>
  );
}

function PatternDetails({ pattern, onClose }: { pattern: Pattern; onClose: () => void }) {
  const navigate = useNavigate();
  const { ownedPatternIds, purchase, projects, startProject: createProject } = useSession();
  const owned = ownedPatternIds.includes(pattern.id);
  const [size, setSize] = useState<string | null>(pattern.sizes[0]);

  const buyPattern = () => {
    purchase(pattern.id);
    notifications.show({
      title: pattern.price === 0 ? 'Added to your library' : 'Pattern purchased',
      message: `${pattern.title} is in your library. You can start it now.`,
    });
  };

  const needs = [`${pattern.yarn} (${pattern.yardage})`, pattern.tools, ...pattern.notions];

  const existing = projects.find((p) => p.patternId === pattern.id);

  const startProject = () => {
    navigate(paths.project(createProject(pattern.id, size)));
    notifications.show({
      title: existing ? 'Welcome back!' : 'Project started',
      message: existing
        ? `Picking up ${existing.name} where you left off.`
        : `${pattern.title}${size ? ` · ${size}` : ''} was added to your projects.`,
    });
  };

  return (
    <Group align="stretch" gap="xl" wrap="nowrap" h={COLUMN_HEIGHT}>
      <Stack gap={GAP} w={340} style={{ flexShrink: 0 }}>
        <Image src={pattern.image} alt={pattern.title} h={PHOTO_HEIGHT} radius="md" fit="cover" />
        {owned ? (
          <Button fullWidth radius="xl" size="md" h={BUTTON_HEIGHT} onClick={startProject}>
            {existing ? 'Continue project' : 'Start project'}
          </Button>
        ) : (
          <Button fullWidth radius="xl" size="md" h={BUTTON_HEIGHT} onClick={buyPattern}>
            {pattern.price === 0
              ? 'Get pattern for free'
              : `Purchase pattern · ${formatPrice(pattern.price)}`}
          </Button>
        )}
      </Stack>

      <Stack gap="md" style={{ flex: 1, minWidth: 0 }}>
        <div>
          <Group justify="space-between" align="flex-start" wrap="nowrap" gap="sm">
            <Title order={2} lh={1.2}>
              {pattern.title}
            </Title>
            <CloseButton onClick={onClose} aria-label="Close pattern details" />
          </Group>
          <Text c="dimmed" size="sm" mt={4}>
            by @{pattern.designer.username}
          </Text>
        </div>

        <ScrollArea
          type="auto"
          offsetScrollbars
          scrollbarSize={6}
          style={{ flex: 1, minHeight: 0 }}
        >
          <Stack gap="md" pb="xs">
            <Group gap="xs">
              <Rating value={pattern.rating} fractions={10} readOnly size="sm" />
              <Text size="sm" fw={600}>
                {pattern.rating.toFixed(1)}
              </Text>
              <Text size="sm" c="dimmed">
                ({pattern.ratingCount} ratings) · {pattern.projectCount.toLocaleString()} made
              </Text>
            </Group>

            <SimpleGrid cols={4} spacing="sm">
              {[
                { label: 'Skill level', value: pattern.difficulty },
                { label: 'Time', value: pattern.timeEstimate },
                { label: 'Yarn weight', value: pattern.yarnWeight },
                { label: 'Price', value: formatPrice(pattern.price) },
              ].map((fact) => (
                <Paper key={fact.label} bg="gray.0" radius="md" px="sm" py={8}>
                  <Text size="xs" c="dimmed">
                    {fact.label}
                  </Text>
                  <Text size="sm" fw={600}>
                    {fact.value}
                  </Text>
                </Paper>
              ))}
            </SimpleGrid>

            <Text size="sm">{pattern.description}</Text>

            <div>
              <Text fw={700} size="sm" mb={6}>
                What you’ll need
              </Text>
              <Stack gap={6}>
                {needs.map((item) => (
                  <Checkbox key={item} label={item} size="sm" radius="sm" />
                ))}
              </Stack>
            </div>

            <div>
              <Text fw={700} size="sm" mb={4}>
                Gauge
              </Text>
              <Text size="sm" c="dimmed">
                {pattern.gauge}
              </Text>
            </div>

            <div>
              <Text fw={700} size="sm" mb={4}>
                Finished size
              </Text>
              <Text size="sm" c="dimmed">
                {pattern.finishedSize}
              </Text>
            </div>

            {pattern.sizes.length > 1 && !existing && (
              <Select
                label="Size"
                data={pattern.sizes}
                value={size}
                onChange={setSize}
                allowDeselect={false}
                w={240}
              />
            )}
          </Stack>
        </ScrollArea>
      </Stack>
    </Group>
  );
}
