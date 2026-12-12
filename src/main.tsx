import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MantineProvider } from '@mantine/core';
import { ModalsProvider } from '@mantine/modals';
import { Notifications } from '@mantine/notifications';
import { RouterProvider } from 'react-router/dom';

import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/dropzone/styles.css';
import '@mantine/notifications/styles.css';

import { router } from '@/routes/router';
import { SessionProvider } from '@/session/SessionProvider';
import { cssVariablesResolver, theme } from '@/theme';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver}>
      <ModalsProvider>
        <Notifications />
        <SessionProvider>
          <RouterProvider router={router} />
        </SessionProvider>
      </ModalsProvider>
    </MantineProvider>
  </StrictMode>,
);
