'use client'

import { createContext, type ReactNode, useContext, useState } from 'react'
import { getCurrentUser, login, logout } from '../lib/auth'
import type { User } from '../types'

interface AuthContextType {
  user: User | null
  login: (email: string) => Promise<boolean>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(getCurrentUser())
  const [loading, setLoading] = useState(false)

  const handleLogin = async (email: string): Promise<boolean> => {
    setLoading(true)
    try {
      const loggedInUser = login(email)
      if (loggedInUser) {
        setUser(loggedInUser)
        return true
      }
      return false
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login: handleLogin,
        logout: handleLogout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
