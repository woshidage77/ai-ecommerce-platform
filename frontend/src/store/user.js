import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const username = ref(localStorage.getItem('username') || '')

  const setToken = (val) => {
    token.value = val
    localStorage.setItem('token', val)
  }

  const setUsername = (val) => {
    username.value = val
    localStorage.setItem('username', val)
  }

  const logout = () => {
    token.value = ''
    username.value = ''
    localStorage.removeItem('token')
    localStorage.removeItem('username')
  }

  const isLoggedIn = () => !!token.value

  return { token, username, setToken, setUsername, logout, isLoggedIn }
})
