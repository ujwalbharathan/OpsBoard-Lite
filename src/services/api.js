const CACHE_DURATION = 60 * 1000

const cache = {
  projects: {
    data: null,
    timestamp: null,
  },
  users: {
    data: null,
    timestamp: null,
  },
}

function isCacheValid(key) {
  const cached = cache[key]
  if (!cached || !cached.data || !cached.timestamp) {
    return false
  }
  const now = Date.now()
  return (now - cached.timestamp) < CACHE_DURATION
}

async function fetchWithErrorHandling(url) {
  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data = await response.json()
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

export const api = {
  async getProjects() {
    if (isCacheValid('projects')) {
      return { data: cache.projects.data, error: null, fromCache: true }
    }

    const result = await fetchWithErrorHandling('https://dummyjson.com/products')
    
    if (result.data) {
      cache.projects = {
        data: result.data,
        timestamp: Date.now(),
      }
    }
    
    return { ...result, fromCache: false }
  },

  async getUsers() {
    if (isCacheValid('users')) {
      return { data: cache.users.data, error: null, fromCache: true }
    }

    const result = await fetchWithErrorHandling('https://dummyjson.com/users')
    
    if (result.data) {
      cache.users = {
        data: result.data,
        timestamp: Date.now(),
      }
    }
    
    return { ...result, fromCache: false }
  },

  clearCache() {
    cache.projects = { data: null, timestamp: null }
    cache.users = { data: null, timestamp: null }
  },
}
