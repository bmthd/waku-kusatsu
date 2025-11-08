'use client'

import { Box, Button, Flex, Heading, Menu, Text } from '~/ui'
import { useAuth } from '../../contexts/auth-context'
import { USER_ROLES } from '../../types'

export function Header() {
  const { user, logout } = useAuth()

  return (
    <Box as="header" bg="blue.500" color="white" p={4}>
      <Flex justify="space-between" align="center" maxW="1200px" mx="auto">
        <Heading size="lg">React Tokyo タスク管理</Heading>

        {user ? (
          <Flex align="center" gap={4}>
            <Text fontSize="sm">
              {user.name} ({USER_ROLES[user.role]})
            </Text>
            <Menu.Root>
              <Menu.Trigger asChild>
                <Button variant="ghost" size="sm" color="white">
                  メニュー
                </Button>
              </Menu.Trigger>
              <Menu.Content>
                <Menu.Item onClick={logout}>ログアウト</Menu.Item>
              </Menu.Content>
            </Menu.Root>
          </Flex>
        ) : (
          <Text fontSize="sm">未ログイン</Text>
        )}
      </Flex>
    </Box>
  )
}
