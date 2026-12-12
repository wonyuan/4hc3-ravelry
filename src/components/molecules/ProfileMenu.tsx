import { Avatar, Button, Group, Menu, Text, UnstyledButton } from '@mantine/core';
import { IconChevronDown, IconLogout } from '@tabler/icons-react';
import { useNavigate } from 'react-router';

import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';

import classes from './ProfileMenu.module.css';

export function ProfileMenu() {
  const { user, logout } = useSession();
  const navigate = useNavigate();

  if (!user) {
    return (
      <Button variant="default" size="xs" onClick={() => navigate(paths.login)}>
        Log in
      </Button>
    );
  }

  return (
    <Menu position="bottom-end" width={240} shadow="md" withinPortal>
      <Menu.Target>
        <UnstyledButton className={classes.trigger} aria-label="Open profile menu">
          <Group gap={6} wrap="nowrap">
            <Avatar
              src="/profile_pic.svg"
              styles={{ image: { objectFit: 'contain', transform: 'scale(0.8)' } }}
              name={user.name}
              color="initials"
              radius="xl"
              size={35}
            />
            <Text size="sm" fw={500}>
              {user.name.split(' ')[0]}
            </Text>
            <IconChevronDown size={14} stroke={1.5} />
          </Group>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        <Group gap="sm" p="sm" wrap="nowrap">
          <Avatar
            src="/profile_pic.svg"
            styles={{ image: { objectFit: 'contain', transform: 'scale(0.8)' } }}
            name={user.name}
            color="initials"
            radius="xl"
            size={48}
          />
          <div style={{ minWidth: 0 }}>
            <Text fw={700} size="sm" truncate>
              {user.name}
            </Text>
            <Text c="dimmed" size="xs" truncate>
              @{user.username}
            </Text>
          </div>
        </Group>

        <Menu.Divider />
        <Menu.Item
          color="red"
          leftSection={<IconLogout size={16} />}
          onClick={() => {
            logout();
            navigate(paths.login);
          }}
        >
          Log out
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
