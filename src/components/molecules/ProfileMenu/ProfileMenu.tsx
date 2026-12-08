import { Avatar, Badge, Button, Group, Menu, Text, UnstyledButton } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconChevronDown, IconLogout, IconSettings, IconUser } from '@tabler/icons-react';
import { useNavigate } from 'react-router';

import { mockUsers } from '@/data/users';
import { paths } from '@/routes/paths';
import { useSession } from '@/session/useSession';
import type { User } from '@/types/user';

import classes from './ProfileMenu.module.css';

const roleLabel = (user: User) => (user.role === 'creator' ? 'Creator' : 'Member');

export function ProfileMenu() {
  const { user, login, logout } = useSession();
  const navigate = useNavigate();

  if (!user) {
    return (
      <Button variant="default" size="xs" onClick={() => login(mockUsers[0].id)}>
        Log in
      </Button>
    );
  }

  const otherProfiles = mockUsers.filter((u) => u.id !== user.id);

  const switchTo = (next: User) => {
    login(next.id);
    navigate(paths.home);
    notifications.show({
      title: `Switched to ${next.name}`,
      message:
        next.role === 'creator' ? 'Creator tools are now available.' : 'Viewing as a member.',
    });
  };

  return (
    <Menu position="bottom-end" width={260} shadow="md" withinPortal>
      <Menu.Target>
        <UnstyledButton className={classes.trigger} aria-label="Open profile menu">
          <Group gap={8} wrap="nowrap">
            <Avatar name={user.name} color="initials" radius="xl" size={28} />
            <Text size="sm" fw={500}>
              {user.name.split(' ')[0]}
            </Text>
            <IconChevronDown size={14} stroke={1.5} />
          </Group>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        <Group gap="sm" p="sm" wrap="nowrap">
          <Avatar name={user.name} color="initials" radius="xl" />
          <div style={{ minWidth: 0 }}>
            <Text fw={700} size="sm" truncate>
              {user.name}
            </Text>
            <Text c="dimmed" size="xs" truncate>
              @{user.username}
            </Text>
          </div>
          <Badge
            ml="auto"
            size="sm"
            variant="light"
            color={user.role === 'creator' ? undefined : 'gray'}
          >
            {roleLabel(user)}
          </Badge>
        </Group>

        <Menu.Divider />
        <Menu.Item leftSection={<IconUser size={16} />} onClick={() => navigate(paths.profile)}>
          Profile
        </Menu.Item>
        <Menu.Item
          leftSection={<IconSettings size={16} />}
          onClick={() => navigate(`${paths.profile}?tab=settings`)}
        >
          Settings
        </Menu.Item>

        <Menu.Divider />
        <Menu.Label>Switch profile</Menu.Label>
        {otherProfiles.map((profile) => (
          <Menu.Item
            key={profile.id}
            leftSection={<Avatar name={profile.name} color="initials" radius="xl" size={22} />}
            rightSection={
              <Text size="xs" c="dimmed">
                {roleLabel(profile)}
              </Text>
            }
            onClick={() => switchTo(profile)}
          >
            {profile.name}
          </Menu.Item>
        ))}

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
