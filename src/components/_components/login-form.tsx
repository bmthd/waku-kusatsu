'use client'

import { useState } from 'react'
import { Box, Button, Card, Heading, Input, Text, VStack } from '~/ui'
import { useAuth } from '../../contexts/auth-context'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const { login, loading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const success = await login(email)
    if (!success) {
      setError('ログインに失敗しました。メールアドレスを確認してください。')
    }
  }

  return (
    <Box maxW="400px" mx="auto" mt={20}>
      <Card.Root>
        <Card.Header>
          <Heading size="md" textAlign="center">
            React Tokyo タスク管理
          </Heading>
        </Card.Header>
        <Card.Body>
          <VStack gap={4} as="form" onSubmit={handleSubmit}>
            <Box w="100%">
              <Input
                type="email"
                placeholder="メールアドレス"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </Box>

            {error && (
              <Box bg="red.50" p={3} borderRadius="md" w="100%">
                <Text color="red.700" fontSize="sm">
                  {error}
                </Text>
              </Box>
            )}

            <Button type="submit" colorScheme="blue" w="100%" loading={loading}>
              ログイン
            </Button>

            <Box textAlign="center" fontSize="sm" color="gray.600">
              <Text>テスト用アカウント:</Text>
              <Text>daishi@reacttokyo.jp (承認者)</Text>
              <Text>teruhisa@reacttokyo.jp (承認者)</Text>
              <Text>member1@reacttokyo.jp (メンバー)</Text>
            </Box>
          </VStack>
        </Card.Body>
      </Card.Root>
    </Box>
  )
}
