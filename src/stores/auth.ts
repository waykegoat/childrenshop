import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'

const STORAGE_KEY = 'auth_user'

// Demo admin credentials (local only)
const ADMIN_EMAIL = 'admin@treehouse.shop'
const ADMIN_PASSWORD = 'admin123'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)

  const isAuthenticated = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  function persist() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user: user.value, token: token.value })
    )
  }

  function loadFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const data = JSON.parse(stored)
        user.value = data.user
        token.value = data.token
      } catch (e) {
        console.error('Failed to parse auth data', e)
      }
    }
  }

  function login(email: string, password: string): boolean {
    if (!email || !password) return false

    const isAdminLogin =
      email.toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD

    user.value = {
      id: isAdminLogin ? 'admin' : '1',
      email,
      name: isAdminLogin ? 'Администратор' : email.split('@')[0],
      role: isAdminLogin ? 'admin' : 'user'
    }
    token.value = 'mock-token-' + Date.now()
    persist()
    return true
  }

  function register(email: string, password: string, name: string): boolean {
    if (!email || !password || !name) return false

    user.value = {
      id: Date.now().toString(),
      email,
      name,
      role: 'user'
    }
    token.value = 'mock-token-' + Date.now()
    persist()
    return true
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  loadFromStorage()

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    adminEmail: ADMIN_EMAIL,
    adminPassword: ADMIN_PASSWORD,
    login,
    register,
    logout
  }
})
