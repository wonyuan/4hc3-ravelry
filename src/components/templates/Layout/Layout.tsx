import { Outlet } from 'react-router';

// Shared layout for signed-in pages (header/nav will go here).
export function Layout() {
  return <Outlet />;
}
