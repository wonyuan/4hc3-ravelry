import { Logo } from '@/components/atoms/Logo';
import { NavLinks } from '@/components/molecules/NavLinks';
import { ProfileMenu } from '@/components/molecules/ProfileMenu';

import classes from './Navbar.module.css';

export function Navbar() {
  return (
    <div className={classes.bar}>
      <Logo />
      <NavLinks />
      <div className={classes.right}>
        <ProfileMenu />
      </div>
    </div>
  );
}
