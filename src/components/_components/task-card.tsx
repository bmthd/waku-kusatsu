import { Badge, Card, HStack, Text, VStack } from '~/ui'
import { mockUsers } from '../../lib/auth'
import type { Task, User } from '../../types'
import { TASK_CATEGORIES, TASK_PRIORITIES, TASK_STATUSES } from '../../types'

interface TaskCardProps {
  task: Task
  onClick?: () => void
  onStatusChange?: (taskId: string, newStatus: Task['status']) => void
}

export function TaskCard({ task, onClick }: TaskCardProps) {
  const assignee = mockUsers.find((user: User) => user.id === task.assignee_id)
  const _creator = mockUsers.find((user: User) => user.id === task.creator_id)

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'high':
        return 'red'
      case 'medium':
        return 'yellow'
      case 'low':
        return 'green'
      default:
        return 'gray'
    }
  }

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'created':
        return 'gray'
      case 'in_progress':
        return 'blue'
      case 'review':
        return 'purple'
      case 'approval_pending':
        return 'orange'
      case 'completed':
        return 'green'
      default:
        return 'gray'
    }
  }

  const formatDate = (date: Date | undefined) => {
    if (!date) return ''
    return new Date(date).toLocaleDateString('ja-JP', {
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <Card.Root
      cursor="pointer"
      onClick={onClick}
      _hover={{ shadow: 'md', transform: 'translateY(-1px)' }}
      transition="all 0.2s"
    >
      <Card.Body p={4}>
        <VStack align="stretch" gap={3}>
          <HStack justify="space-between" align="flex-start">
            <Text fontWeight="medium" fontSize="sm" flex={1} lineClamp={2}>
              {task.title}
            </Text>
            <Badge colorScheme={getPriorityColor(task.priority)} size="sm">
              {TASK_PRIORITIES[task.priority]}
            </Badge>
          </HStack>

          {task.description && (
            <Text fontSize="xs" color="gray.600" lineClamp={2}>
              {task.description}
            </Text>
          )}

          <HStack justify="space-between" align="center">
            <Badge colorScheme={getStatusColor(task.status)} variant="subtle">
              {TASK_STATUSES[task.status]}
            </Badge>
            <Text fontSize="xs" color="gray.500">
              {TASK_CATEGORIES[task.category]}
            </Text>
          </HStack>

          {assignee && (
            <Text fontSize="xs" color="gray.600">
              担当: {assignee.name}
            </Text>
          )}

          {task.due_date && (
            <Text fontSize="xs" color="gray.600">
              期限: {formatDate(task.due_date)}
            </Text>
          )}
        </VStack>
      </Card.Body>
    </Card.Root>
  )
}
