import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { jwtDecode } from 'jwt-decode'
import * as authApi from '../api/auth'
import type { LoginDto, RegisterDto } from '../types/auth'

interface JwtPayload {
  role?: string
  'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'?: string
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('token'))
  const email = ref<string | null>(localStorage.getItem('email'))
  const fullName = ref<string | null>(localStorage.getItem('fullName'))

  const isLoggedIn = computed(() => !!token.value)

  const isAdmin = computed(() => {
    if (!token.value) return false
    try {
      const payload = jwtDecode<JwtPayload>(token.value)
      const role =
        payload.role ||
        payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
      return role === 'Admin'
    } catch {
      return false
    }
  })

  function setAuth(t: string, e: string, name: string) {
    token.value = t
    email.value = e
    fullName.value = name
    localStorage.setItem('token', t)
    localStorage.setItem('email', e)
    localStorage.setItem('fullName', name)
  }

  async function login(dto: LoginDto) {
    const res = await authApi.login(dto)
    if (res.data.data) {
      const { token: t, email: e, fullName: name } = res.data.data
      setAuth(t, e, name)
    } else {
      throw new Error(res.data.message ?? '登入失敗')
    }
  }

  async function register(dto: RegisterDto) {
    const res = await authApi.register(dto)
    if (res.data.data) {
      const { token: t, email: e, fullName: name } = res.data.data
      setAuth(t, e, name)
    } else {
      throw new Error(res.data.message ?? '註冊失敗')
    }
  }

  function logout() {
    token.value = null
    email.value = null
    fullName.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('email')
    localStorage.removeItem('fullName')
  }

  return { token, email, fullName, isLoggedIn, isAdmin, login, register, logout }
})
