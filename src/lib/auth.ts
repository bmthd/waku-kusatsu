import type { User } from '../types'

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Daishi Kato',
    discord_id: 'daishi_kato',
    role: 'approver',
    email: 'daishi@reacttokyo.jp',
    created_at: new Date(),
  },
  {
    id: '2',
    name: 'Teruhisa',
    discord_id: 'teruhisa',
    role: 'approver',
    email: 'teruhisa@reacttokyo.jp',
    created_at: new Date(),
  },
  {
    id: '3',
    name: '運営メンバー',
    discord_id: 'member1',
    role: 'member',
    email: 'member1@reacttokyo.jp',
    created_at: new Date(),
  },
]

let currentUser: User | null = null

export const getCurrentUser = (): User | null => {
  return currentUser
}

export const login = (email: string): User | null => {
  const user = mockUsers.find(u => u.email === email)
  if (user) {
    currentUser = user
    return user
  }
  return null
}

export const logout = (): void => {
  currentUser = null
}

export const isApprover = (user: User): boolean => {
  return user.role === 'approver' || user.role === 'admin'
}

export const canApproveTask = (user: User): boolean => {
  return user.role === 'approver' || user.role === 'admin'
}
