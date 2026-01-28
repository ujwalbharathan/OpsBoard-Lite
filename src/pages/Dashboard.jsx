import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../services/api'
import { LoadingSpinner } from '../components/LoadingSpinner'

export function Dashboard() {
  const { user, role } = useAuth()
  const [stats, setStats] = useState({
    projects: 0,
    users: 0,
    loading: true,
    error: null,
  })
  const [recentItems, setRecentItems] = useState([])

  useEffect(() => {
    async function fetchStats() {
      setStats((prev) => ({ ...prev, loading: true, error: null }))
      
      const [projectsResult, usersResult] = await Promise.all([
        api.getProjects(),
        api.getUsers(),
      ])

      if (projectsResult.error || usersResult.error) {
        setStats((prev) => ({
          ...prev,
          loading: false,
          error: projectsResult.error || usersResult.error,
        }))
        return
      }

      const projects = projectsResult.data?.products || []
      const users = usersResult.data?.users || []

      setStats({
        projects: projects.length,
        users: users.length,
        loading: false,
        error: null,
      })

      const recent = [
        ...projects.slice(0, 3).map((p) => ({
          id: p.id,
          title: p.title,
          type: 'project',
          date: new Date().toISOString(),
        })),
        ...users.slice(0, 2).map((u) => ({
          id: u.id,
          title: `${u.firstName} ${u.lastName}`,
          type: 'user',
          date: new Date().toISOString(),
        })),
      ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)

      setRecentItems(recent)
    }

    fetchStats()
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {user}</p>
      </div>

      {stats.loading ? (
        <div className="flex justify-center items-center py-12">
          <LoadingSpinner />
        </div>
      ) : stats.error ? (
        <div className="card p-6">
          <div className="text-red-600">Error loading dashboard: {stats.error}</div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Projects</p>
                  <p className="text-3xl font-semibold text-gray-900 mt-2">{stats.projects}</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-primary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-3xl font-semibold text-gray-900 mt-2">{stats.users}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Your Role</p>
                  <p className="text-3xl font-semibold text-gray-900 mt-2 capitalize">{role}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Items</h2>
            {recentItems.length === 0 ? (
              <div className="text-center py-8 text-gray-500">No recent items</div>
            ) : (
              <div className="space-y-3">
                {recentItems.map((item) => (
                  <div
                    key={`${item.type}-${item.id}`}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          item.type === 'project' ? 'bg-primary-500' : 'bg-green-500'
                        }`}
                      />
                      <div>
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-500 capitalize">{item.type}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
