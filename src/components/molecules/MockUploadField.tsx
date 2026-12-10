import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Button, Group, Paper, Stack, Text, UnstyledButton, VisuallyHidden } from '@mantine/core';

import { errorColor } from '@/theme/colors';

type MockUploadFieldProps = {
  /** id for the upload button, so a form can move focus to it. */
  id: string;
  label: string;
  actionLabel: string;
  hint: string;
  icon: ReactNode;
  fileName: string | null;
  /** Shown beside the file name once attached. */
  preview: ReactNode;
  onAttach: () => void;
  onRemove: () => void;
  error?: string;
  required?: boolean;
};

/**
 * Proof-of-concept upload: clicking "attaches" a mock file instead of opening a file picker.
 */
export function MockUploadField({
  id,
  label,
  actionLabel,
  hint,
  icon,
  fileName,
  preview,
  onAttach,
  onRemove,
  error,
  required,
}: MockUploadFieldProps) {
  const uid = useId();
  const labelId = `${uid}-label`;
  const actionId = `${uid}-action`;
  const hintId = `${uid}-hint`;
  const errorId = `${uid}-error`;

  const uploadRef = useRef<HTMLButtonElement>(null);
  const removeRef = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);

  // Keep keyboard focus in place when the upload area swaps with the attached file.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (fileName ? removeRef : uploadRef).current?.focus();
  }, [fileName]);

  const attach = () => {
    moveFocus.current = true;
    onAttach();
  };

  const remove = () => {
    moveFocus.current = true;
    onRemove();
  };

  return (
    <div>
      <Text id={labelId} component="p" fw={600} size="sm" mb={6}>
        {label}
        {required && (
          <>
            {' '}
            <Text component="span" c={errorColor} aria-hidden>
              *
            </Text>
            <VisuallyHidden>(required)</VisuallyHidden>
          </>
        )}
      </Text>

      {fileName ? (
        <Paper withBorder radius="md" p="sm">
          <Group justify="space-between" wrap="nowrap">
            <Group gap="sm" wrap="nowrap">
              {preview}
              <div>
                <Text size="sm" fw={600}>
                  {fileName}
                </Text>
                <Text size="xs" c="dimmed">
                  Attached
                </Text>
              </div>
            </Group>
            <Button
              ref={removeRef}
              variant="default"
              size="xs"
              onClick={remove}
              aria-label={`Remove ${fileName}`}
            >
              Remove
            </Button>
          </Group>
        </Paper>
      ) : (
        <UnstyledButton
          ref={uploadRef}
          id={id}
          onClick={attach}
          w="100%"
          aria-labelledby={`${labelId} ${actionId}`}
          aria-describedby={error ? `${hintId} ${errorId}` : hintId}
          aria-invalid={error ? true : undefined}
        >
          <Paper
            withBorder
            radius="md"
            p="lg"
            style={{
              borderStyle: 'dashed',
              borderWidth: 2,
              borderColor: error ? errorColor : 'var(--mantine-color-gray-6)',
            }}
          >
            <Stack align="center" gap={6}>
              {icon}
              <Text id={actionId} fw={600}>
                {actionLabel}
              </Text>
              <Text id={hintId} size="sm" c="dimmed" ta="center">
                {hint}
              </Text>
            </Stack>
          </Paper>
        </UnstyledButton>
      )}

      {error && (
        <Text id={errorId} c={errorColor} size="sm" mt={4}>
          {error}
        </Text>
      )}

      <VisuallyHidden role="status">{fileName ? `${fileName} attached` : ''}</VisuallyHidden>
    </div>
  );
}
