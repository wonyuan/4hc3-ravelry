import { Center } from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';

type ImagePlaceholderProps = {
  height?: number;
  width?: number | string;
};

/** Grey stand-in for an uploaded cover image (proof of concept, no real image). */
export function ImagePlaceholder({ height = 120, width = '100%' }: ImagePlaceholderProps) {
  return (
    <Center
      role="img"
      aria-label="Cover image placeholder"
      bg="gray.2"
      h={height}
      w={width}
      style={{ borderRadius: 'var(--mantine-radius-md)', flexShrink: 0 }}
    >
      <IconPhoto size={28} color="var(--mantine-color-gray-7)" aria-hidden />
    </Center>
  );
}
