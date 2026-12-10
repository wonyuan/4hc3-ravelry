import type { Pattern, Section, Step } from '@/types/pattern';
import type { Project } from '@/types/project';

export interface FlatStep {
  step: Step;
  section: Section;
  index: number;
}

export const flattenSteps = (pattern: Pattern): FlatStep[] =>
  pattern.sections
    .flatMap((section) => section.steps.map((step) => ({ step, section })))
    .map((s, index) => ({ ...s, index }));

/** Where a project is: the last ticked step and the next one to work. */
export function getProgress(pattern: Pattern, project: Project) {
  const steps = flattenSteps(pattern);
  const done = new Set(project.completedStepIds);
  const finishedCount = steps.filter((s) => done.has(s.step.id)).length;
  const lastIndex = steps.reduce((last, s) => (done.has(s.step.id) ? s.index : last), -1);
  const lastFinished = lastIndex >= 0 ? steps[lastIndex] : undefined;
  const current = steps.find((s) => !done.has(s.step.id));
  const percent = steps.length ? Math.round((finishedCount / steps.length) * 100) : 0;

  return { steps, done, finishedCount, lastFinished, current, percent, total: steps.length };
}

/** "Tick the last step you finished": everything up to and including it counts as done. */
export const completeThrough = (steps: FlatStep[], index: number) =>
  steps.slice(0, index + 1).map((s) => s.step.id);

export const stepAnchor = (stepId: string) => `step-${stepId}`;
export const STEPS_TOP_ID = 'pattern-steps';
