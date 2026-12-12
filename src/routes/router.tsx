import { createBrowserRouter } from 'react-router';

import { Layout } from '@/components/templates/Layout';
import { Creator } from '@/pages/Creator';
import { Home } from '@/pages/Home';
import { Login } from '@/pages/Login';
import { Patterns } from '@/pages/Patterns';
import { NotFound } from '@/pages/NotFound';
import { Project } from '@/pages/Project';
import { Projects } from '@/pages/Projects';
import { paths } from '@/routes/paths';
import { RedirectToPatterns } from '@/routes/RedirectToPatterns';

export const router = createBrowserRouter([
  { path: paths.login, element: <Login /> },
  {
    element: <Layout />,
    children: [
      { path: paths.home, element: <Home /> },
      { path: '/search', element: <RedirectToPatterns /> },
      { path: paths.patterns, element: <Patterns /> },
      { path: paths.projects, element: <Projects /> },
      { path: paths.project(), element: <Project /> },
      { path: paths.creator, element: <Creator /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
