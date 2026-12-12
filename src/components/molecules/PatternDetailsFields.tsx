import { useId } from 'react';
import {
  Input,
  SegmentedControl,
  Select,
  SimpleGrid,
  Stack,
  TagsInput,
  TextInput,
} from '@mantine/core';

import type { Craft, Difficulty, YarnWeight } from '@/types/pattern';
import type { SubmissionDetails } from '@/types/submission';

const craftOptions = [
  { value: 'knitting', label: 'Knitting' },
  { value: 'crochet', label: 'Crochet' },
];

const difficulties: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];

const yarnWeights: YarnWeight[] = ['Lace', 'Fingering', 'Sport', 'DK', 'Worsted', 'Aran', 'Bulky'];

type PatternDetailsFieldsProps = {
  value: SubmissionDetails;
  onChange?: (value: SubmissionDetails) => void;
  readOnly?: boolean;
  titleError?: string;
};

export function PatternDetailsFields({
  value,
  onChange,
  readOnly = false,
  titleError,
}: PatternDetailsFieldsProps) {
  const craftLabelId = useId();
  const difficultyLabelId = useId();

  const set = <K extends keyof SubmissionDetails>(key: K, next: SubmissionDetails[K]) =>
    onChange?.({ ...value, [key]: next });

  const text = (key: keyof SubmissionDetails) => ({
    value: value[key] as string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(key, e.currentTarget.value),
    readOnly,
  });

  return (
    <Stack gap="md">
      <TextInput label="Pattern title" required={!readOnly} error={titleError} {...text('title')} />

      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md" verticalSpacing="md">
        <div>
          <Input.Label id={craftLabelId} labelElement="div">
            Craft
          </Input.Label>
          <SegmentedControl
            aria-labelledby={craftLabelId}
            data={craftOptions}
            value={value.craft}
            onChange={(v) => set('craft', v as Craft)}
            readOnly={readOnly}
            fullWidth
            mt={4}
          />
        </div>
        <div>
          <Input.Label id={difficultyLabelId} labelElement="div">
            Difficulty
          </Input.Label>
          <SegmentedControl
            aria-labelledby={difficultyLabelId}
            data={difficulties}
            value={value.difficulty}
            onChange={(v) => set('difficulty', v as Difficulty)}
            readOnly={readOnly}
            fullWidth
            mt={4}
          />
        </div>
        <TextInput
          label="Pattern type"
          placeholder="e.g. Sweater, scarf"
          {...text('patternType')}
        />
        <TextInput
          label={value.craft === 'crochet' ? 'Hook size' : 'Needle size'}
          placeholder={value.craft === 'crochet' ? 'e.g. 4 mm (G/6)' : 'e.g. 4.5 mm (US 7)'}
          {...text('needleSize')}
        />
        <TextInput
          label="Amount of yarn used"
          placeholder="e.g. 1,100 yd (1,005 m)"
          {...text('yarnAmount')}
        />
        <Select
          label="Yarn weight"
          data={yarnWeights}
          value={value.yarnWeight}
          onChange={(v) => v && set('yarnWeight', v as YarnWeight)}
          allowDeselect={false}
          readOnly={readOnly}
        />
        <TextInput label="Specific yarn used" {...text('yarn')} />
      </SimpleGrid>

      <TextInput
        label="Yarn material breakdown"
        placeholder="e.g. 70% wool, 20% silk, 10% merino"
        {...text('fiberContent')}
      />

      <TagsInput
        label="Sizes available"
        description={
          readOnly ? undefined : 'Press Enter after each size. Leave empty if not applicable.'
        }
        placeholder={readOnly ? 'Not applicable' : 'Add a size'}
        value={value.sizes}
        onChange={(v) => set('sizes', v)}
        readOnly={readOnly}
      />

      <TagsInput
        label="Languages pattern is available in"
        description={readOnly ? undefined : 'Press Enter after each language.'}
        placeholder={readOnly ? undefined : 'Add a language'}
        value={value.languages}
        onChange={(v) => set('languages', v)}
        readOnly={readOnly}
      />
    </Stack>
  );
}
