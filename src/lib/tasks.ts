import type { Comment, Task } from '../types'

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'React Tokyo 次回イベント企画',
    description: '2025年2月開催予定のイベントの企画を立案する',
    category: 'event',
    priority: 'high',
    status: 'created',
    creator_id: '3',
    assignee_id: '3',
    due_date: new Date('2025-01-15'),
    created_at: new Date('2025-01-01'),
    updated_at: new Date('2025-01-01'),
  },
  {
    id: '2',
    title: 'Webサイトのスピーカー情報更新',
    description:
      '前回イベントのスピーカー情報をアーカイブに移動し、次回イベント用ページを準備',
    category: 'web',
    priority: 'medium',
    status: 'in_progress',
    creator_id: '3',
    assignee_id: '3',
    due_date: new Date('2025-01-20'),
    created_at: new Date('2025-01-02'),
    updated_at: new Date('2025-01-05'),
  },
  {
    id: '3',
    title: 'Discord サーバーの設定見直し',
    description: 'チャンネル構成とロール設定の最適化',
    category: 'other',
    priority: 'low',
    status: 'review',
    creator_id: '3',
    assignee_id: '3',
    due_date: new Date('2025-02-01'),
    created_at: new Date('2025-01-03'),
    updated_at: new Date('2025-01-06'),
  },
]

export const mockComments: Comment[] = [
  {
    id: '1',
    task_id: '1',
    user_id: '1',
    content:
      '企画書のドラフトを確認しました。会場の候補地についてもう少し調査が必要そうです。',
    created_at: new Date('2025-01-04'),
  },
  {
    id: '2',
    task_id: '2',
    user_id: '2',
    content: 'レスポンシブ対応も併せて確認してください。',
    created_at: new Date('2025-01-05'),
  },
]

const tasks = [...mockTasks]
let comments = [...mockComments]
let nextTaskId = 4
let nextCommentId = 3

export const getTasks = (): Task[] => {
  return tasks
}

export const getTask = (id: string): Task | undefined => {
  return tasks.find(task => task.id === id)
}

export const createTask = (
  taskData: Omit<Task, 'id' | 'created_at' | 'updated_at'>
): Task => {
  const newTask: Task = {
    ...taskData,
    id: nextTaskId.toString(),
    created_at: new Date(),
    updated_at: new Date(),
  }
  tasks.push(newTask)
  nextTaskId++
  return newTask
}

export const updateTask = (
  id: string,
  updates: Partial<Omit<Task, 'id' | 'created_at'>>
): Task | null => {
  const taskIndex = tasks.findIndex(task => task.id === id)
  if (taskIndex === -1) return null

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...updates,
    updated_at: new Date(),
  } as Task
  return tasks[taskIndex] ?? null
}

export const deleteTask = (id: string): boolean => {
  const taskIndex = tasks.findIndex(task => task.id === id)
  if (taskIndex === -1) return false

  tasks.splice(taskIndex, 1)
  comments = comments.filter(comment => comment.task_id !== id)
  return true
}

export const getTaskComments = (taskId: string): Comment[] => {
  return comments.filter(comment => comment.task_id === taskId)
}

export const addComment = (
  taskId: string,
  userId: string,
  content: string
): Comment => {
  const newComment: Comment = {
    id: nextCommentId.toString(),
    task_id: taskId,
    user_id: userId,
    content,
    created_at: new Date(),
  }
  comments.push(newComment)
  nextCommentId++
  return newComment
}

export const getTasksByStatus = (status: Task['status']): Task[] => {
  return tasks.filter(task => task.status === status)
}

export const getTasksByAssignee = (userId: string): Task[] => {
  return tasks.filter(task => task.assignee_id === userId)
}

export const getTasksNeedingApproval = (): Task[] => {
  return tasks.filter(task => task.status === 'approval_pending')
}
