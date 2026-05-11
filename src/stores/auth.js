import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  AUTH_SERVICE_ID,
  SSO_LOGIN_URL,
  fetchCurrentUser,
  fetchCurrentUserPermissions,
  validateSession,
} from '@/services/authApi'

const FULL_ACCESS_CODES = new Set(['all:all:all', 'finance:all:all'])

function selectRole(roles = []) {
  return roles.find((role) => role.service_id === AUTH_SERVICE_ID)
    ?? roles.find((role) => role.service_id === null)
    ?? null
}

function buildDisplayName(user) {
  if (!user) {
    return ''
  }

  return [user.surname, user.name, user.patronymic].filter(Boolean).join(' ')
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const role = ref(null)
  const permissions = ref([])
  const isReady = ref(false)
  const isLoading = ref(false)
  const error = ref(null)
  let authPromise = null

  const displayName = computed(() => buildDisplayName(user.value))
  const shortName = computed(() => {
    if (!user.value) {
      return ''
    }

    return [user.value.name, user.value.surname?.[0] ? `${user.value.surname[0]}.` : '']
      .filter(Boolean)
      .join(' ')
  })
  const initials = computed(() => user.value?.name?.[0] ?? user.value?.surname?.[0] ?? 'П')
  const hasPermissions = computed(() => permissions.value.length > 0)
  const hasFullAccess = computed(() => permissions.value.some((permission) => FULL_ACCESS_CODES.has(permission.code)))

  function hasPermission(code) {
    return hasFullAccess.value || permissions.value.some((permission) => permission.code === code)
  }

  function redirectToLogin() {
    window.location.replace(SSO_LOGIN_URL)
  }

  async function loadSession() {
    if (isReady.value) {
      return true
    }

    if (authPromise) {
      return authPromise
    }

    isLoading.value = true
    error.value = null

    authPromise = (async () => {
      try {
        const session = await validateSession()

        if (!session?.valid) {
          redirectToLogin()
          return false
        }

        const [currentUser, currentPermissions] = await Promise.all([
          fetchCurrentUser(),
          fetchCurrentUserPermissions(),
        ])

        user.value = currentUser
        role.value = selectRole(currentUser?.roles)
        permissions.value = Array.isArray(currentPermissions) ? currentPermissions : []
        isReady.value = true

        if (!hasPermissions.value) {
          redirectToLogin()
          return false
        }

        return true
      } catch (loadError) {
        error.value = loadError
        redirectToLogin()
        return false
      } finally {
        isLoading.value = false
        authPromise = null
      }
    })()

    return authPromise
  }

  return {
    user,
    role,
    permissions,
    isReady,
    isLoading,
    error,
    displayName,
    shortName,
    initials,
    hasPermissions,
    hasFullAccess,
    hasPermission,
    loadSession,
  }
})
