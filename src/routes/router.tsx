import { createBrowserRouter } from 'react-router';

import { Layout } from '@/components/templates/Layout';
import { Home } from '@/pages/Home';
import { Login } from '@/pages/Login';
import { NotFound } from '@/pages/NotFound';
import { Project } from '@/pages/Project';
import { Projects } from '@/pages/Projects';
import { paths } from '@/routes/paths';

export const router = createBrowserRouter([
  { path: paths.login, element: <Login /> },
  {
    element: <Layout />,
    children: [
      { path: paths.home, element: <Home /> },
      { path: paths.projects, element: <Projects /> },
      { path: paths.project(), element: <Project /> },
    ],
  },
  { path: '*', element: <NotFound /> },
]);
