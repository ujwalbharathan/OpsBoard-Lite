import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  VIEWER: 'viewer',
}

const ROLE_USERS = {
  'admin@example.com': ROLES.ADMIN,
  'manager@example.com': ROLES.MANAGER,
  'viewer@example.com': ROLES.VIEWER,
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    const savedRole = localStorage.getItem('role')
    if (savedUser && savedRole) {
      setUser(savedUser)
      setRole(savedRole)
    }
  }, [])

  const login = (email) => {
    const userRole = ROLE_USERS[email]
    if (userRole) {
      setUser(email)
      setRole(userRole)
      localStorage.setItem('user', email)
      localStorage.setItem('role', userRole)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
    setRole(null)
    localStorage.removeItem('user')
    localStorage.removeItem('role')
  }

  return (
    <AuthContext.Provider value={{ user, role, login, logout, ROLES }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
