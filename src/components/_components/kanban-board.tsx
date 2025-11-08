import { Box, Grid, Heading, Text, VStack } from '~/ui'
import type { Task } from '../../types'
import { TaskCard } from './task-card'

interface KanbanBoardProps {
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onStatusChange: (taskId: string, newStatus: Task['status']) => void
}

export function KanbanBoard({
  tasks,
  onTaskClick,
  onStatusChange,
}: KanbanBoardProps) {
  const columns: Array<{ status: Task['status']; title: string }> = [
    { status: 'created', title: '作成' },
    { status: 'in_progress', title: '進行中' },
    { status: 'review', title: 'レビュー中' },
    { status: 'approval_pending', title: '承認待ち' },
    { status: 'completed', title: '完了' },
  ]

  const getTasksByStatus = (status: Task['status']) => {
    return tasks.filter(task => task.status === status)
  }

  return (
    <Grid templateColumns="repeat(5, 1fr)" gap={4} h="100%" overflow="auto">
      {columns.map(column => {
        const columnTasks = getTasksByStatus(column.status)

        return (
          <Box
            key={column.status}
            bg="gray.50"
            p={4}
            borderRadius="lg"
            minH="500px"
          >
            <VStack align="stretch" gap={4}>
              <Box textAlign="center">
                <Heading size="md" color="gray.700">
                  {column.title}
                </Heading>
                <Text fontSize="sm" color="gray.500">
                  {columnTasks.length}件
                </Text>
              </Box>

              <VStack align="stretch" gap={3}>
                {columnTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onClick={() => onTaskClick(task)}
                    onStatusChange={onStatusChange}
                  />
                ))}
              </VStack>
            </VStack>
          </Box>
        )
      })}
    </Grid>
  )
}
