import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const currentUser = ref<{ id: string; name: string; email: string; role: string } | null>(null)
  const isAuthenticated = ref(false)

  async function login(email: string, password: string) {
    isAuthenticated.value = true
    currentUser.value = { id: '1', name: 'Admin', email, role: 'admin' }
  }

  function logout() {
    currentUser.value = null
    isAuthenticated.value = false
  }

  return { currentUser, isAuthenticated, login, logout }
})
