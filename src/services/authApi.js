export const AUTH_SERVICE_ID = '18e6caf9-00a1-48a0-b6c6-f94332274eb3'
export const SSO_LOGIN_URL = 'https://sso.st29.ru/?url=salary.st29.ru'

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      ...options.headers,
    },
  })

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  return response.json()
}

export function validateSession() {
  return requestJson('/api/as/auth/validate-session', {
    method: 'POST',
  })
}

export function fetchCurrentUser() {
  return requestJson('/api/as/users/me')
}

export function fetchCurrentUserPermissions(serviceId = AUTH_SERVICE_ID) {
  return requestJson(`/api/as/users/me/permissions/${serviceId}`)
}
