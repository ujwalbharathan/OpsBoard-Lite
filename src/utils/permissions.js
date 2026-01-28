const PERMISSIONS = {
  PROJECT_VIEW: 'project:view',
  PROJECT_CREATE: 'project:create',
  PROJECT_DELETE: 'project:delete',
  USER_VIEW: 'user:view',
  USER_MANAGE: 'user:manage',
}

const ROLE_PERMISSIONS = {
  admin: [
    PERMISSIONS.PROJECT_VIEW,
    PERMISSIONS.PROJECT_CREATE,
    PERMISSIONS.PROJECT_DELETE,
    PERMISSIONS.USER_VIEW,
    PERMISSIONS.USER_MANAGE,
  ],
  manager: [
    PERMISSIONS.PROJECT_VIEW,
    PERMISSIONS.PROJECT_CREATE,
  ],
  viewer: [
    PERMISSIONS.PROJECT_VIEW,
  ],
}

export function hasPermission(role, action, resource) {
  if (!role) return false
  
  const permission = `${resource}:${action}`
  const rolePerms = ROLE_PERMISSIONS[role] || []
  
  return rolePerms.includes(permission)
}

export function canAccessRoute(role, route) {
  if (!role) return false
  
  if (route === '/users') {
    return hasPermission(role, 'manage', 'user')
  }
  
  return true
}

export { PERMISSIONS }
