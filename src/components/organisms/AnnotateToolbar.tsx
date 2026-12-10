import { Badge, Button, Container, Group, SegmentedControl, Text } from '@mantine/core';
import {
  IconArrowBackUp,
  IconEraser,
  IconHighlight,
  IconNote,
  IconPencil,
} from '@tabler/icons-react';

import type { AnnotateTool } from '@/components/organisms/AnnotationLayer';

import classes from './AnnotateToolbar.module.css';

interface AnnotateToolbarProps {
  tool: AnnotateTool;
  onToolChange: (tool: AnnotateTool) => void;
  canUndo: boolean;
  hasMarks: boolean;
  onUndo: () => void;
  onClear: () => void;
  onDone: () => void;
}

const tools = [
  { value: 'pen', label: 'Pen', icon: IconPencil },
  { value: 'highlighter', label: 'Highlighter', icon: IconHighlight },
  { value: 'text', label: 'Text note', icon: IconNote },
  { value: 'eraser', label: 'Eraser', icon: IconEraser },
] as const;

export function AnnotateToolbar({
  tool,
  onToolChange,
  canUndo,
  hasMarks,
  onUndo,
  onClear,
  onDone,
}: AnnotateToolbarProps) {
  return (
    <>
      <Badge
        className={classes.hint}
        size="lg"
        radius="xl"
        variant="filled"
        color="dark"
        tt="none"
        fw={500}
      >
        Annotating: draw or write anywhere on the pattern. Your marks save with this project.
      </Badge>

      <div className={classes.bar}>
        <Container size="xl" py="sm">
          <Group justify="space-between" wrap="nowrap">
            <Group gap="sm" wrap="nowrap">
              <Text size="sm" fw={600} c="dimmed">
                Tools
              </Text>
              <SegmentedControl
                radius="xl"
                value={tool}
                onChange={(v) => onToolChange(v as AnnotateTool)}
                data={tools.map(({ value, label, icon: Icon }) => ({
                  value,
                  label: (
                    <Group gap={6} wrap="nowrap">
                      <Icon size={16} />
                      {label}
                    </Group>
                  ),
                }))}
              />
            </Group>
            <Group gap="sm" wrap="nowrap">
              <Button
                variant="default"
                radius="xl"
                leftSection={<IconArrowBackUp size={16} />}
                onClick={onUndo}
                disabled={!canUndo}
              >
                Undo
              </Button>
              <Button variant="default" radius="xl" onClick={onClear} disabled={!hasMarks}>
                Clear marks
              </Button>
              <Button radius="xl" onClick={onDone}>
                Done
              </Button>
            </Group>
          </Group>
        </Container>
      </div>
    </>
  );
}
