import { useState } from 'react';
import { Button, Container, Group, Stack, Text, Transition } from '@mantine/core';
import { useHotkeys, useIntersection } from '@mantine/hooks';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconDeviceFloppy,
  IconMoodEmpty,
  IconPencil,
} from '@tabler/icons-react';
import dayjs from 'dayjs';
import { Link, useNavigate, useParams } from 'react-router';

import { AnnotateToolbar } from '@/components/organisms/AnnotateToolbar';
import { AnnotationLayer, type AnnotateTool } from '@/components/organisms/AnnotationLayer';
import { PatternSteps } from '@/components/organisms/PatternSteps';
import { ProjectAbout } from '@/components/organisms/ProjectAbout';
import { ProjectHero } from '@/components/organisms/ProjectHero';
import {
  FinishProjectModal,
  SaveExitModal,
  SomethingWrongModal,
} from '@/components/organisms/ProjectModals';
import { ProjectReviews } from '@/components/organisms/ProjectReviews';
import { getPattern } from '@/data/patterns';
import { completeThrough, getProgress, STEPS_TOP_ID, stepAnchor } from '@/data/progress';
import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';
import type { Annotations } from '@/types/project';

import classes from './Project.module.css';

type Dialog = 'wrong' | 'save' | 'finish' | null;

const EMPTY_ANNOTATIONS: Annotations = { strokes: [], notes: [] };

const today = () => dayjs().format('YYYY-MM-DD');

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export function Project() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, updateProject } = useSession();
  const [dialog, setDialog] = useState<Dialog>(null);
  const { ref: heroRef, entry } = useIntersection({ threshold: 0 });
  const [annotating, setAnnotating] = useState(false);
  const [tool, setTool] = useState<AnnotateTool>('pen');
  const [history, setHistory] = useState<Annotations[]>([]);
  useHotkeys([['Escape', () => setAnnotating(false)]]);

  const project = projects.find((p) => p.id === projectId);
  const pattern = project && getPattern(project.patternId);

  if (!project || !pattern) {
    return (
      <Stack align="center" gap="xs" py={96}>
        <IconMoodEmpty size={40} stroke={1.25} color="var(--mantine-color-gray-5)" />
        <Text fw={600}>We couldn’t find that project</Text>
        <Button component={Link} to={paths.projects} radius="xl" size="xs" mt="xs">
          Back to my projects
        </Button>
      </Stack>
    );
  }

  const progress = getProgress(pattern, project);
  const { steps, current, lastFinished } = progress;
  const finished = project.status === 'finished';
  const showBar = !finished && !annotating && entry !== null && !entry.isIntersecting;
  const annotations = project.annotations ?? EMPTY_ANNOTATIONS;
  const hasMarks = annotations.strokes.length + annotations.notes.length > 0;

  const commitAnnotations = (next: Annotations) => {
    setHistory((h) => [...h, annotations]);
    updateProject(project.id, { annotations: next });
  };

  const undo = () => {
    const previous = history.at(-1);
    if (!previous) return;
    setHistory((h) => h.slice(0, -1));
    updateProject(project.id, { annotations: previous });
  };

  const startAnnotating = () => {
    setAnnotating(true);
    scrollToId(STEPS_TOP_ID);
  };

  const setCompleted = (completedStepIds: string[]) =>
    updateProject(project.id, { completedStepIds, lastWorkedAt: today() });

  const toggleStep = (index: number, checked: boolean) =>
    setCompleted(completeThrough(steps, checked ? index : index - 1));

  const continueWorking = () => scrollToId(current ? stepAnchor(current.step.id) : STEPS_TOP_ID);

  const resetProgress = () =>
    modals.openConfirmModal({
      title: 'Reset progress?',
      children: (
        <Text size="sm">
          This unticks all {progress.finishedCount} finished steps of {project.name}.
        </Text>
      ),
      labels: { confirm: 'Reset progress', cancel: 'Keep my progress' },
      confirmProps: { color: 'red', radius: 'xl' },
      cancelProps: { radius: 'xl' },
      radius: 'lg',
      centered: true,
      onConfirm: () => {
        updateProject(project.id, { completedStepIds: [], status: 'in-progress' });
        scrollToId(STEPS_TOP_ID);
      },
    });

  const rewindTo = (index: number) => {
    const resume = steps[index + 1];
    setCompleted(completeThrough(steps, index));
    setDialog(null);
    notifications.show({
      title: resume ? `Back to ${resume.step.label}` : 'Rewound',
      message:
        index >= 0
          ? `Everything after ${steps[index].step.label} is unticked.`
          : 'Starting over from the first step.',
    });
    if (resume) window.setTimeout(() => scrollToId(stepAnchor(resume.step.id)), 200);
  };

  const recheckCurrent = () => {
    setDialog(null);
    if (current) window.setTimeout(() => scrollToId(stepAnchor(current.step.id)), 200);
  };

  const save = () => {
    updateProject(project.id, { lastWorkedAt: today() });
    setDialog('save');
  };

  const finish = ({ photo, rating, notes }: { photo?: string; rating: number; notes: string }) => {
    updateProject(project.id, {
      status: 'finished',
      lastWorkedAt: today(),
      photo,
      rating: rating || undefined,
      notes: notes.trim() || project.notes,
    });
    setDialog(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    notifications.show({
      color: 'teal',
      title: 'Project complete!',
      message: `${project.name} is saved to your finished projects.`,
    });
  };

  const finishedSteps = steps.filter((s) => progress.done.has(s.step.id));

  return (
    <Stack gap={96} pb={annotating ? 160 : 120}>
      <Stack gap="md">
        <Button
          component={Link}
          to={paths.projects}
          variant="subtle"
          color="gray"
          radius="xl"
          size="compact-sm"
          leftSection={<IconArrowLeft size={16} />}
          w="fit-content"
          ml={-8}
        >
          My projects
        </Button>
        <div ref={heroRef}>
          <ProjectHero
            project={project}
            pattern={pattern}
            progress={progress}
            onContinue={continueWorking}
            onReset={resetProgress}
          />
        </div>
      </Stack>

      <ProjectAbout pattern={pattern} />

      <ProjectReviews pattern={pattern} />

      <div style={{ position: 'relative' }}>
        <PatternSteps
          pattern={pattern}
          project={project}
          progress={progress}
          onToggle={toggleStep}
          onFinish={() => setDialog('finish')}
        />
        <AnnotationLayer
          annotations={annotations}
          editing={annotating}
          tool={tool}
          onCommit={commitAnnotations}
        />
      </div>

      {annotating && (
        <AnnotateToolbar
          tool={tool}
          onToolChange={setTool}
          canUndo={history.length > 0}
          hasMarks={hasMarks}
          onUndo={undo}
          onClear={() => commitAnnotations(EMPTY_ANNOTATIONS)}
          onDone={() => setAnnotating(false)}
        />
      )}

      <Transition mounted={showBar} transition="slide-down" duration={200}>
        {(style) => (
          <div className={classes.bar} style={style}>
            <Container size="xl" py="sm">
              <Group justify="space-between" wrap="nowrap">
                <div>
                  <Text fw={700} size="sm">
                    {project.name}
                    {current ? ` · ${current.section.title}` : ''}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {current ? `On ${current.step.label}` : 'All steps ticked'}
                    {lastFinished ? ` · last finished ${lastFinished.step.label}` : ''}
                  </Text>
                </div>
                <Group gap="sm" wrap="nowrap">
                  <Button
                    variant="default"
                    radius="xl"
                    size="sm"
                    leftSection={<IconPencil size={16} />}
                    onClick={startAnnotating}
                  >
                    Annotate
                  </Button>
                  <Button
                    variant="default"
                    radius="xl"
                    size="sm"
                    leftSection={<IconAlertTriangle size={16} />}
                    onClick={() => setDialog('wrong')}
                    disabled={progress.finishedCount === 0}
                  >
                    Something’s wrong
                  </Button>
                  <Button
                    radius="xl"
                    size="sm"
                    leftSection={<IconDeviceFloppy size={16} />}
                    onClick={save}
                  >
                    Save & exit
                  </Button>
                </Group>
              </Group>
            </Container>
          </div>
        )}
      </Transition>

      <SomethingWrongModal
        opened={dialog === 'wrong'}
        onClose={() => setDialog(null)}
        finished={finishedSteps}
        steps={steps}
        terms={pattern.terms}
        onRewind={rewindTo}
        onRecheckCurrent={recheckCurrent}
      />
      <SaveExitModal
        opened={dialog === 'save'}
        onClose={() => setDialog(null)}
        onLeave={() => navigate(paths.projects)}
        currentLabel={current?.step.label}
        lastLabel={lastFinished?.step.label}
      />
      <FinishProjectModal
        key={project.id}
        opened={dialog === 'finish'}
        onClose={() => setDialog(null)}
        projectName={project.name}
        totalSteps={progress.total}
        onSave={finish}
      />
    </Stack>
  );
}
