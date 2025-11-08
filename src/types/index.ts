export interface User {
  id: string
  name: string
  discord_id?: string
  role: 'admin' | 'approver' | 'member'
  email: string
  created_at: Date
}

export interface Task {
  id: string
  title: string
  description?: string
  category: 'event' | 'web' | 'content' | 'other'
  priority: 'high' | 'medium' | 'low'
  status:
    | 'created'
    | 'in_progress'
    | 'review'
    | 'approval_pending'
    | 'completed'
  assignee_id?: string
  creator_id: string
  approver_id?: string
  due_date?: Date
  created_at: Date
  updated_at: Date
}

export interface Comment {
  id: string
  task_id: string
  user_id: string
  content: string
  created_at: Date
}

export interface Notification {
  id: string
  task_id: string
  user_id: string
  type:
    | 'task_created'
    | 'task_updated'
    | 'review_requested'
    | 'approval_needed'
    | 'due_soon'
    | 'overdue'
  sent_at: Date
  discord_message_id?: string
}

export interface NotificationSettings {
  granularity: 'assignee_only' | 'stakeholders' | 'all'
  due_notifications: boolean
  emergency_notifications: boolean
}

export const TASK_STATUSES = {
  created: '作成',
  in_progress: '進行中',
  review: 'レビュー中',
  approval_pending: '承認待ち',
  completed: '完了',
} as const

export const TASK_CATEGORIES = {
  event: 'イベント',
  web: 'Web更新',
  content: 'コンテンツ',
  other: 'その他',
} as const

export const TASK_PRIORITIES = {
  high: '高',
  medium: '中',
  low: '低',
} as const

export const USER_ROLES = {
  admin: '管理者',
  approver: '承認者',
  member: 'メンバー',
} as const

export const DISCORD_ROLES = {
  EVENT_TEAM: '@イベント担当',
  WEB_TEAM: '@Web担当',
  CONTENT_TEAM: '@コンテンツ担当',
  ALL_MEMBERS: '@運営メンバー',
  APPROVERS: '@承認者',
} as const
