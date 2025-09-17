import React, { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('adminToken')
    const userData = localStorage.getItem('adminUser')
    
    if (token && userData) {
      setIsAuthenticated(true)
      setUser(JSON.parse(userData))
    }
    
    setLoading(false)
  }, [])

  const login = async (credentials) => {
    try {
      // For demo purposes, using hardcoded admin credentials
      // In production, this should call your backend API
      if (credentials.username === 'admin' && credentials.password === 'admin123') {
        const userData = {
          id: 1,
          username: 'admin',
          name: 'Administrator',
          role: 'admin'
        }
        
        localStorage.setItem('adminToken', 'demo-token-123')
        localStorage.setItem('adminUser', JSON.stringify(userData))
        
        setIsAuthenticated(true)
        setUser(userData)
        
        toast.success('Login successful!')
        return true
      } else {
        toast.error('Invalid credentials')
        return false
      }
    } catch (error) {
      toast.error('Login failed')
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminUser')
    setIsAuthenticated(false)
    setUser(null)
    toast.success('Logged out successfully')
  }

  const value = {
    isAuthenticated,
    user,
    loading,
    login,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
