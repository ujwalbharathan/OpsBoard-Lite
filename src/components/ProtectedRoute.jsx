import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { canAccessRoute } from '../utils/permissions'

export function ProtectedRoute({ children, route }) {
  const { role } = useAuth()

  if (!role) {
    return <Navigate to="/login" replace />
  }

  if (route && !canAccessRoute(role, route)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}
