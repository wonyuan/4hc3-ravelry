import { useState } from 'react';
import { Button, Container, Group, Stack, Text, Transition } from '@mantine/core';
import { useIntersection } from '@mantine/hooks';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconDeviceFloppy,
  IconMoodEmpty,
} from '@tabler/icons-react';
import dayjs from 'dayjs';
import { Link, useNavigate, useParams } from 'react-router';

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
import {
  completeThrough,
  getProgress,
  STEPS_TOP_ID,
  stepAnchor,
  type FlatStep,
} from '@/data/progress';
import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';

import classes from './Project.module.css';

type Dialog = 'wrong' | 'save' | 'finish' | null;

const today = () => dayjs().format('YYYY-MM-DD');

const scrollToId = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export function Project() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { projects, updateProject } = useSession();
  const [dialog, setDialog] = useState<Dialog>(null);
  const { ref: heroRef, entry } = useIntersection({ threshold: 0 });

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
  const showBar = !finished && entry !== null && !entry.isIntersecting;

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

  const goBackTo = (step: FlatStep) => {
    setCompleted(completeThrough(steps, step.index));
    setDialog(null);
    notifications.show({
      title: `Back to ${steps[step.index + 1]?.step.label ?? step.step.label}`,
      message: `Everything after ${step.step.label} is unticked.`,
    });
    window.setTimeout(() => scrollToId(stepAnchor(step.step.id)), 200);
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

  const recent = steps
    .filter((s) => progress.done.has(s.step.id))
    .slice(-3)
    .reverse();

  return (
    <Stack gap={96} pb={120}>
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

      <PatternSteps
        pattern={pattern}
        project={project}
        progress={progress}
        onToggle={toggleStep}
        onFinish={() => setDialog('finish')}
      />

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
        recent={recent}
        onGoBack={goBackTo}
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
