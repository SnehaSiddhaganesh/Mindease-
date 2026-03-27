import React, { createContext, useContext, useEffect, useState } from 'react'
import { apiClient } from '@/lib/apiClient'

interface User {
  id: number
  email: string
  fullName: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  signUp: (email: string, password: string, fullName: string) => Promise<any>
  signIn: (email: string, password: string) => Promise<any>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Don't try to validate token on startup - just load immediately
    setLoading(false)
  }, [])

  const signUp = async (email: string, password: string, fullName: string) => {
    try {
      const response = await apiClient.auth.signUp(email, password, fullName)
      
      // Store token and user data
      localStorage.setItem('authToken', response.token)
      localStorage.setItem('userId', response.user.id.toString())
      
      setUser(response.user)
      return response
    } catch (error) {
      throw error
    }
  }

  const signIn = async (email: string, password: string) => {
    try {
      const response = await apiClient.auth.signIn(email, password)
      
      // Store token and user data
      localStorage.setItem('authToken', response.token)
      localStorage.setItem('userId', response.user.id.toString())
      
      setUser(response.user)
      return response
    } catch (error) {
      throw error
    }
  }

  const signOut = async () => {
    try {
      await apiClient.auth.signOut()
    } catch (error) {
      console.error('Sign out error:', error)
    } finally {
      // Clear stored data regardless of API response
      localStorage.removeItem('authToken')
      localStorage.removeItem('userId')
      setUser(null)
    }
  }

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}