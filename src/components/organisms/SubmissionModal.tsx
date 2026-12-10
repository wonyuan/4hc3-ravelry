import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Alert,
  Button,
  Group,
  Modal,
  NumberInput,
  Stack,
  Text,
  Textarea,
  Title,
} from '@mantine/core';
import {
  IconArrowLeft,
  IconArrowRight,
  IconFileTypePdf,
  IconPhotoUp,
  IconSparkles,
} from '@tabler/icons-react';

import { ImagePlaceholder } from '@/components/atoms/ImagePlaceholder';
import { MockUploadField } from '@/components/molecules/MockUploadField';
import { PatternDetailsFields } from '@/components/molecules/PatternDetailsFields';
import { extractPatternDetails, suggestPrice } from '@/api/submissions';
import { formatPrice } from '@/data/submissionStatus';
import { infoColor } from '@/theme/colors';
import type { SubmissionDetails, SubmissionDraft } from '@/types/submission';

const MOCK_PDF_NAME = 'my-pattern.pdf';
const MOCK_IMAGE_NAME = 'cover-photo.jpg';

const fieldIds = {
  pdf: 'submission-pdf',
  image: 'submission-cover-image',
  description: 'submission-description',
  price: 'submission-price',
} as const;

type Step1Errors = Partial<Record<keyof typeof fieldIds, string>>;

type SubmissionModalProps = {
  opened: boolean;
  onClose: () => void;
  onSubmit: (draft: SubmissionDraft) => Promise<void>;
  /** Pre-fills the form, e.g. when resubmitting a rejected pattern. */
  initial?: SubmissionDraft;
};

/**
 * Two-step pattern submission. Give it a new `key` each time it opens so the form starts fresh.
 */
export function SubmissionModal({ opened, onClose, onSubmit, initial }: SubmissionModalProps) {
  const [step, setStep] = useState<0 | 1>(0);
  const [fileName, setFileName] = useState<string | null>(initial?.fileName ?? null);
  const [coverImage, setCoverImage] = useState<string | null>(initial?.coverImage ?? null);
  const [description, setDescription] = useState(initial?.description ?? '');
  const [price, setPrice] = useState<number | string>(initial?.price ?? '');
  // Suggested once a description exists; cleared if the description is emptied.
  const [suggestedPrice, setSuggestedPrice] = useState<number | null>(() =>
    initial?.description.trim() ? suggestPrice() : null,
  );
  const [showAutofillNote, setShowAutofillNote] = useState(true);
  const [details, setDetails] = useState<SubmissionDetails | null>(initial?.details ?? null);
  const [errors, setErrors] = useState<Step1Errors>({});
  const [titleError, setTitleError] = useState<string>();
  const [reading, setReading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const stepChanged = useRef(false);

  // Move focus to the new step's heading so screen reader users hear where they are.
  useEffect(() => {
    if (!stepChanged.current) return;
    stepChanged.current = false;
    headingRef.current?.focus();
  }, [step]);

  const goTo = (next: 0 | 1) => {
    stepChanged.current = true;
    setStep(next);
  };

  const clearError = (key: keyof Step1Errors) =>
    setErrors((prev) => ({ ...prev, [key]: undefined }));

  const attachPdf = () => {
    setFileName(MOCK_PDF_NAME);
    clearError('pdf');
  };

  const removePdf = () => {
    setFileName(null);
    setDetails(null);
  };

  const next = async () => {
    const found: Step1Errors = {
      pdf: fileName ? undefined : 'Upload a pattern PDF to continue.',
      image: coverImage ? undefined : 'Upload a cover image to continue.',
      description: description.trim() ? undefined : 'Enter a pattern description.',
      price: price === '' ? 'Enter a price. Use 0 to make the pattern free.' : undefined,
    };
    setErrors(found);
    const firstInvalid = (Object.keys(fieldIds) as (keyof typeof fieldIds)[]).find(
      (key) => found[key],
    );
    if (firstInvalid) {
      document.getElementById(fieldIds[firstInvalid])?.focus();
      return;
    }
    if (!details) {
      setReading(true);
      setDetails(await extractPatternDetails());
      setReading(false);
    }
    goTo(1);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!fileName || !coverImage || !details || typeof price !== 'number') return;
    if (!details.title.trim()) {
      setTitleError('Enter a pattern title.');
      return;
    }
    setSubmitting(true);
    await onSubmit({ fileName, coverImage, description: description.trim(), price, details });
    setSubmitting(false);
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Pattern Submission"
      size="lg"
      radius="lg"
      centered
      closeButtonProps={{ 'aria-label': 'Close pattern submission' }}
      overlayProps={{ backgroundOpacity: 0.45, blur: 2 }}
      styles={{ title: { fontWeight: 700, fontSize: 'var(--mantine-font-size-lg)' } }}
    >
      {step === 0 ? (
        <Stack gap="lg">
          <div>
            <Text size="sm" c="dimmed">
              Step 1 of 2
            </Text>
            <Title order={3} size="h4" ref={headingRef} tabIndex={-1}>
              Upload your pattern
            </Title>
          </div>

          <MockUploadField
            id={fieldIds.pdf}
            label="Pattern PDF"
            actionLabel="Upload pattern PDF"
            hint="Click to choose a file. We’ll read the pattern details from it for you."
            icon={<IconFileTypePdf size={32} aria-hidden />}
            preview={<IconFileTypePdf size={28} aria-hidden />}
            fileName={fileName}
            onAttach={attachPdf}
            onRemove={removePdf}
            error={errors.pdf}
            required
          />

          <MockUploadField
            id={fieldIds.image}
            label="Cover image"
            actionLabel="Upload cover image"
            hint="Click to choose a photo of the finished piece."
            icon={<IconPhotoUp size={32} aria-hidden />}
            preview={<ImagePlaceholder height={72} width={96} />}
            fileName={coverImage}
            onAttach={() => {
              setCoverImage(MOCK_IMAGE_NAME);
              clearError('image');
            }}
            onRemove={() => setCoverImage(null)}
            error={errors.image}
            required
          />

          <Textarea
            id={fieldIds.description}
            label="Pattern description"
            description="Tell knitters and crocheters what makes this pattern special."
            required
            error={errors.description}
            autosize
            minRows={4}
            maxRows={8}
            value={description}
            onChange={(e) => {
              const text = e.currentTarget.value;
              setDescription(text);
              if (text.trim()) {
                clearError('description');
                if (suggestedPrice === null) setSuggestedPrice(suggestPrice());
              } else {
                setSuggestedPrice(null);
              }
            }}
          />

          <div>
            <NumberInput
              id={fieldIds.price}
              label="Price"
              description="Enter 0 to make the pattern free."
              required
              error={errors.price}
              prefix="$"
              decimalScale={2}
              fixedDecimalScale
              min={0}
              allowNegative={false}
              thousandSeparator=","
              hideControls
              w={{ base: '100%', sm: 220 }}
              value={price}
              onChange={(value) => {
                setPrice(value);
                if (value !== '') clearError('price');
              }}
            />
            <div aria-live="polite">
              {suggestedPrice === null ? (
                <Text size="sm" c="dimmed" mt={6}>
                  Add a description to see a suggested price.
                </Text>
              ) : (
                <Group gap="xs" mt={6}>
                  <Text size="sm">
                    Suggested price: <b>{formatPrice(suggestedPrice)}</b>
                  </Text>
                  <Button
                    variant="subtle"
                    size="compact-sm"
                    onClick={() => {
                      setPrice(suggestedPrice);
                      clearError('price');
                    }}
                    aria-label={`Use suggested price, ${formatPrice(suggestedPrice)}`}
                  >
                    Use suggested price
                  </Button>
                </Group>
              )}
            </div>
          </div>

          <Group justify="flex-end">
            <Button
              onClick={next}
              loading={reading}
              rightSection={<IconArrowRight size={18} aria-hidden />}
            >
              Next
            </Button>
          </Group>
          {reading && (
            <Text role="status" size="sm" c="dimmed" ta="right" mt={-12}>
              Reading pattern details from your PDF…
            </Text>
          )}
        </Stack>
      ) : (
        details && (
          <form onSubmit={submit} noValidate>
            <Stack gap="lg">
              <div>
                <Text size="sm" c="dimmed">
                  Step 2 of 2
                </Text>
                <Title order={3} size="h4" ref={headingRef} tabIndex={-1}>
                  Check the pattern details
                </Title>
              </div>

              {showAutofillNote && (
                <Alert
                  variant="light"
                  color={infoColor}
                  icon={<IconSparkles size={18} aria-hidden />}
                  title="Filled in from your PDF"
                  withCloseButton
                  closeButtonLabel="Dismiss"
                  onClose={() => {
                    setShowAutofillNote(false);
                    // The focused close button is gone; return focus to the step heading.
                    headingRef.current?.focus();
                  }}
                  styles={{ title: { color: 'var(--mantine-color-text)' } }}
                >
                  Check each field and edit anything that’s wrong before you submit.
                </Alert>
              )}

              <PatternDetailsFields
                value={details}
                onChange={(value) => {
                  setDetails(value);
                  if (value.title.trim()) setTitleError(undefined);
                }}
                titleError={titleError}
              />

              <Group justify="space-between">
                <Button
                  variant="default"
                  onClick={() => goTo(0)}
                  leftSection={<IconArrowLeft size={18} aria-hidden />}
                >
                  Back
                </Button>
                <Button type="submit" loading={submitting}>
                  Submit
                </Button>
              </Group>
            </Stack>
          </form>
        )
      )}
    </Modal>
  );
}
