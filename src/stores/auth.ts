import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'

const STORAGE_KEY = 'auth_user'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)

  const isAuthenticated = computed(() => !!user.value)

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
    if (email && password) {
      user.value = {
        id: '1',
        email,
        name: email.split('@')[0]
      }
      token.value = 'mock-token-' + Date.now()
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        user: user.value,
        token: token.value
      }))
      
      return true
    }
    return false
  }

  function register(email: string, password: string, name: string): boolean {
    if (email && password && name) {
      user.value = {
        id: Date.now().toString(),
        email,
        name
      }
      token.value = 'mock-token-' + Date.now()
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        user: user.value,
        token: token.value
      }))
      
      return true
    }
    return false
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
    login,
    register,
    logout
  }
})
