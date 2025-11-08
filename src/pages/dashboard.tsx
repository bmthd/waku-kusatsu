'use client'

import { useEffect, useState } from 'react'
import { Box, Button, Heading, HStack, VStack } from '~/ui'
import { KanbanBoard } from '../components/_components/kanban-board'
import { LoginForm } from '../components/_components/login-form'
import { TaskCard } from '../components/_components/task-card'
import { Header } from '../components/layout/header'
import { AuthProvider, useAuth } from '../contexts/auth-context'
import { getTasks, updateTask } from '../lib/tasks'
import type { Task } from '../types'

function DashboardContent() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState<Task[]>([])
  const [view, setView] = useState<'kanban' | 'list'>('kanban')

  useEffect(() => {
    setTasks(getTasks())
  }, [])

  const handleTaskClick = (task: Task) => {
    console.log('Task clicked:', task)
  }

  const handleStatusChange = (taskId: string, newStatus: Task['status']) => {
    const updatedTask = updateTask(taskId, { status: newStatus })
    if (updatedTask) {
      setTasks(getTasks())
    }
  }

  if (!user) {
    return (
      <Box minH="100vh" bg="gray.50">
        <Header />
        <LoginForm />
      </Box>
    )
  }

  const myTasks = tasks.filter(task => task.assignee_id === user.id)
  const approvalTasks =
    user.role === 'approver'
      ? tasks.filter(task => task.status === 'approval_pending')
      : []

  return (
    <Box minH="100vh" bg="gray.50">
      <Header />

      <Box maxW="1200px" mx="auto" p={6}>
        <VStack gap={6} align="stretch">
          <HStack justify="space-between" align="center">
            <Heading size="lg">ダッシュボード</Heading>
            <HStack gap={4}>
              <Button
                variant={view === 'kanban' ? 'solid' : 'outline'}
                onClick={() => setView('kanban')}
              >
                カンバンボード
              </Button>
              <Button
                variant={view === 'list' ? 'solid' : 'outline'}
                onClick={() => setView('list')}
              >
                リスト表示
              </Button>
            </HStack>
          </HStack>

          {myTasks.length > 0 && (
            <Box>
              <Heading size="md" mb={4} color="gray.700">
                自分のタスク ({myTasks.length}件)
              </Heading>
              <VStack gap={3} align="stretch">
                {myTasks.slice(0, 3).map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onClick={() => handleTaskClick(task)}
                  />
                ))}
              </VStack>
            </Box>
          )}

          {approvalTasks.length > 0 && (
            <Box>
              <Heading size="md" mb={4} color="orange.600">
                承認待ちタスク ({approvalTasks.length}件)
              </Heading>
              <VStack gap={3} align="stretch">
                {approvalTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onClick={() => handleTaskClick(task)}
                  />
                ))}
              </VStack>
            </Box>
          )}

          <Box>
            <Heading size="md" mb={4} color="gray.700">
              全タスク
            </Heading>
            {view === 'kanban' ? (
              <KanbanBoard
                tasks={tasks}
                onTaskClick={handleTaskClick}
                onStatusChange={handleStatusChange}
              />
            ) : (
              <VStack gap={3} align="stretch">
                {tasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onClick={() => handleTaskClick(task)}
                  />
                ))}
              </VStack>
            )}
          </Box>
        </VStack>
      </Box>
    </Box>
  )
}

export default function Dashboard() {
  return (
    <AuthProvider>
      <DashboardContent />
    </AuthProvider>
  )
}
