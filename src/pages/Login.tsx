import { useState, type FormEvent, type ReactNode } from 'react';
import {
  Anchor,
  Button,
  Group,
  PasswordInput,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { Navigate, useNavigate } from 'react-router';

import { Logo } from '@/components/atoms/Logo';
import { mockUser } from '@/data/users';
import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';
import type { UserRole } from '@/types/user';

import classes from './Login.module.css';

type Mode = 'login' | 'signup';

const copy: Record<Mode, Record<UserRole, { title: string; subtitle: string }>> = {
  login: {
    crafter: {
      title: 'Welcome in!',
      subtitle: 'Pick up your projects right where you left them.',
    },
    creator: {
      title: 'Welcome in!',
      subtitle: 'Check in on your patterns and see what people are making.',
    },
  },
  signup: {
    crafter: {
      title: 'Come on in!',
      subtitle: 'Make an account to save patterns and track your projects.',
    },
    creator: {
      title: 'Open up shop!',
      subtitle: 'Make an account to share and sell your patterns.',
    },
  },
};

interface Errors {
  name?: string;
  email?: string;
  password?: string;
}

export function Login() {
  const { user, login } = useSession();
  const navigate = useNavigate();

  const [mode, setMode] = useState<Mode>('login');
  const [role, setRole] = useState<UserRole>('crafter');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  if (user) return <Navigate to={paths.home} replace />;

  const isSignup = mode === 'signup';
  const { title, subtitle } = copy[mode][role];

  const switchMode = () => {
    setMode(isSignup ? 'login' : 'signup');
    setErrors({});
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    const next: Errors = {};

    if (isSignup && !name.trim()) next.name = 'Enter your name';
    if (!trimmedEmail) next.email = 'Enter your email';
    else if (!/^\S+@\S+\.\S+$/.test(trimmedEmail)) next.email = 'Enter a valid email';
    if (!password) next.password = 'Enter your password';
    else if (isSignup && password.length < 8) next.password = 'Use at least 8 characters';

    // Mock check: there's no backend, so logging in only works for the demo user
    // (any password). Signing up always "works" and logs you in as the demo user.
    if (!isSignup && !next.email && trimmedEmail !== mockUser.email) {
      next.email = 'No account found with that email';
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    login(role);
    navigate(paths.home);
  };

  return (
    <div className={classes.page}>
      <header className={classes.header}>
          <Logo />
      </header>

      <main className={classes.canvas}>
        <div className={classes.store}>
          <div className={classes.roofTop} />
          <div className={classes.roofMid} />
          <div className={classes.roofLow} />

          <div className={classes.wall}>
            <div className={classes.menuColumn} aria-hidden>
              <HangingSign width={106} boardClassName={classes.menuBoard}>
                <div className={classes.yarnStack}>
                  <YarnBall color="var(--mantine-color-clay-5)" />
                  <YarnBall color="var(--mantine-color-clay-2)" />
                  <YarnBall color="var(--mantine-color-clay-7)" />
                </div>
              </HangingSign>
            </div>

            <div className={classes.front}>
              <div className={classes.awning} />
              <div className={classes.frontBody}>
                <div className={classes.door} aria-hidden>
                  <div className={classes.doorInner}>
                    <HangingSign width={130} boardClassName={classes.openBoard}>
                      OPEN
                    </HangingSign>
                  </div>
                </div>

                <section className={classes.window}>
                  <form className={classes.form} onSubmit={handleSubmit} noValidate>
                    <Stack gap="lg">
                      <SegmentedControl
                        value={role}
                        onChange={(value) => setRole(value as UserRole)}
                        data={[
                          { label: 'Crafter', value: 'crafter' },
                          { label: 'Pattern creator', value: 'creator' },
                        ]}
                        radius="xl"
                        classNames={{
                          root: classes.segRoot,
                          indicator: classes.segIndicator,
                          label: classes.segLabel,
                        }}
                        aria-label="I'm entering as"
                        style={{ alignSelf: 'flex-start' }}
                      />

                      <Stack gap={6}>
                        <Title order={1} fz={30} className={classes.title}>
                          {title}
                        </Title>
                        <Text className={classes.subtitle}>{subtitle}</Text>
                      </Stack>

                      <Stack gap="lg">
                        {isSignup && (
                          <TextInput
                            variant="filled"
                            size="lg"
                            placeholder={role === 'creator' ? 'Name or shop name' : 'Name'}
                            aria-label="Name"
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.currentTarget.value)}
                            error={errors.name}
                            classNames={{ root: classes.field, input: classes.input, error: classes.fieldError }}
                          />
                        )}
                        <TextInput
                          variant="filled"
                          size="md"
                          type="email"
                          placeholder="Email"
                          aria-label="Email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.currentTarget.value)}
                          error={errors.email}
                          classNames={{ root: classes.field, input: classes.input, error: classes.fieldError }}
                        />
                        <PasswordInput
                          variant="filled"
                          size="lg"
                          placeholder="Password"
                          aria-label="Password"
                          autoComplete={isSignup ? 'new-password' : 'current-password'}
                          value={password}
                          onChange={(e) => setPassword(e.currentTarget.value)}
                          error={errors.password}
                          classNames={{ root: classes.field, input: classes.input, error: classes.fieldError }}
                        />
                      </Stack>

                      <Group gap="lg" mt="xs">
                        <Button
                          type="submit"
                          size="md"
                          radius="xl"
                          px={40}
                          className={classes.submit}
                        >
                          {isSignup ? 'Sign up' : 'Log in'}
                        </Button>
                        <Text size="sm" className={classes.subtitle}>
                          {isSignup ? 'Already have an account?' : 'New here?'}{' '}
                          <Anchor
                            component="button"
                            type="button"
                            size="sm"
                            className={classes.link}
                            onClick={switchMode}
                          >
                            {isSignup ? 'Log in' : 'Sign up'}
                          </Anchor>
                        </Text>
                      </Group>
                    </Stack>
                  </form>
                </section>
              </div>
            </div>
          </div>

          {/* Sandwich board out front: another way to switch between log in and sign up. */}
          <button type="button" className={classes.aFrame} onClick={switchMode} tabIndex={-1}>
            <svg viewBox="0 0 222 286" width="222" height="286" aria-hidden>
              <polygon className={classes.aFrameSide} points="191,2 221,282 171,284" />
              <polygon className={classes.aFrameFront} points="21,2 191,2 171,284 2,284" />
            </svg>
            <span className={classes.aFrameText}>
              <span>{isSignup ? 'Been here before?' : 'First time?'}</span>
              <strong>{isSignup ? 'Log in' : 'Sign up!'}</strong>
            </span>
          </button>
        </div>
      </main>
    </div>
  );
}

function HangingSign({
  width,
  boardClassName,
  children,
}: {
  width: number;
  boardClassName: string;
  children: ReactNode;
}) {
  const mid = width / 2;
  return (
    <div className={classes.sign}>
      <svg className={classes.hanger} width={width} height={48} aria-hidden>
        <line x1={mid} y1={23} x2={4} y2={47} />
        <line x1={mid} y1={23} x2={width - 4} y2={47} />
        <circle cx={mid} cy={12} r={11} />
      </svg>
      <div className={`${classes.signBoard} ${boardClassName}`}>{children}</div>
    </div>
  );
}

function YarnBall({ color, size = 34 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r="16" fill={color} stroke="var(--line)" />
      <g
        fill="none"
        stroke="rgba(0, 0, 0, 0.25)"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M8 13 C 16 18, 24 18, 32 12" />
        <path d="M5 21 C 15 27, 27 27, 35 20" />
        <path d="M9 30 C 17 33, 25 33, 31 29" />
        <path d="M14 6 C 10 16, 12 28, 19 35" />
      </g>
    </svg>
  );
}