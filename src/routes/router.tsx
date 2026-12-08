import { createBrowserRouter } from 'react-router';

import { Layout } from '@/components/templates/Layout';
import { Chat } from '@/pages/Chat';
import { Chats } from '@/pages/Chats';
import { Community } from '@/pages/Community';
import { Creator } from '@/pages/Creator';
import { Home } from '@/pages/Home';
import { Login } from '@/pages/Login';
import { NotFound } from '@/pages/NotFound';
import { Pattern } from '@/pages/Pattern';
import { Profile } from '@/pages/Profile';
import { Project } from '@/pages/Project';
import { Projects } from '@/pages/Projects';
import { Search } from '@/pages/Search';
import { SubmitPattern } from '@/pages/SubmitPattern';
import { Submission } from '@/pages/Submission';
import { Submissions } from '@/pages/Submissions';
import { Thread } from '@/pages/Thread';
import { paths } from '@/routes/paths';
import { RequireCreator } from '@/routes/RequireCreator';

export const router = createBrowserRouter([
  { path: paths.login, element: <Login /> },
  {
    element: <Layout />,
    children: [
      { path: paths.home, element: <Home /> },
      { path: paths.search(), element: <Search /> },
      { path: paths.pattern(), element: <Pattern /> },

      { path: paths.community, element: <Community /> },
      { path: paths.thread(), element: <Thread /> },
      { path: paths.chats, element: <Chats /> },
      { path: paths.chat(), element: <Chat /> },

      { path: paths.projects, element: <Projects /> },
      { path: paths.project(), element: <Project /> },

      { path: paths.profile, element: <Profile /> },

      {
        element: <RequireCreator />,
        children: [
          { path: paths.creator, element: <Creator /> },
          { path: paths.submitPattern, element: <SubmitPattern /> },
          { path: paths.submissions, element: <Submissions /> },
          { path: paths.submission(), element: <Submission /> },
        ],
      },

      { path: '*', element: <NotFound /> },
    ],
  },
]);
