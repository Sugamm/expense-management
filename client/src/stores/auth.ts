import { useEffect, useSyncExternalStore } from 'react'

const KEY = 'accessToken'
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem(KEY, token)
  else localStorage.removeItem(KEY)
  emit()
}

export function getToken(): string | null {
  return localStorage.getItem(KEY)
}

export function useAuth() {
  const token = useSyncExternalStore(subscribe, getToken, () => null)
  const isAuthenticated = !!token
  return { token, isAuthenticated }
}

export function useAuthEffect(onChange: (t: string | null) => void) {
  useEffect(() => {
    function handler() { onChange(getToken()) }
    return subscribe(handler)
  }, [onChange])
}
