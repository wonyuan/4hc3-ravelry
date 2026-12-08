import { AppShell, Container } from '@mantine/core';
import { Outlet } from 'react-router';

import { Navbar } from '@/components/organisms/Navbar';
import { PatternModal } from '@/components/organisms/PatternModal';

export function Layout() {
  return (
    <AppShell header={{ height: 56 }} padding={0}>
      <AppShell.Header>
        <Navbar />
      </AppShell.Header>
      <AppShell.Main>
        <Container size="xl" py="xl">
          <Outlet />
        </Container>
      </AppShell.Main>
      <PatternModal />
    </AppShell>
  );
}
