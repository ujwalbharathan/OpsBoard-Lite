import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LOGIN_OPTIONS = [
  { email: 'admin@example.com', role: 'Admin', description: 'Full access to all features' },
  { email: 'manager@example.com', role: 'Manager', description: 'Can view and create projects' },
  { email: 'viewer@example.com', role: 'Viewer', description: 'Read-only access' },
]

export function Login() {
  const [selectedEmail, setSelectedEmail] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = (email) => {
    setError('')
    if (login(email)) {
      navigate('/dashboard')
    } else {
      setError('Invalid email address')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">OpsBoard Lite</h1>
          <p className="text-gray-600">Admin Dashboard</p>
        </div>
        <div className="card p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Sign in to your account</h2>
          
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-3">
            {LOGIN_OPTIONS.map((option) => (
              <button
                key={option.email}
                onClick={() => handleLogin(option.email)}
                className="w-full text-left p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900 group-hover:text-primary-700">
                      {option.role}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">{option.email}</div>
                    <div className="text-xs text-gray-400 mt-1">{option.description}</div>
                  </div>
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
