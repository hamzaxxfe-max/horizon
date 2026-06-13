<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')

async function handleLogin() {
  router.push('/')
}
</script>

<template>
  <div class="auth-view">
    <div class="auth-card">
      <h1>Horizon</h1>
      <p class="subtitle">Sign in to your dashboard</p>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>Email</label>
          <input v-model="email" type="email" placeholder="Enter your email" required />
        </div>
        <div class="form-group">
          <label>Password</label>
          <input v-model="password" type="password" placeholder="Enter your password" required />
        </div>
        <button type="submit" class="btn-primary">Sign In</button>
      </form>
    </div>
  </div>
</template>

<style scoped lang="scss">
.auth-view {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: var(--bg-secondary);
}
.auth-card {
  background: var(--card-bg);
  border-radius: 16px;
  padding: 40px;
  width: 400px;
  box-shadow: var(--shadow);
  h1 { text-align: center; color: var(--primary-color); margin-bottom: 8px; }
  .subtitle { text-align: center; color: var(--text-secondary); margin-bottom: 24px; }
}
.form-group {
  margin-bottom: 16px;
  label { display: block; margin-bottom: 6px; color: var(--text-primary); font-size: 14px; }
  input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid var(--border-color);
    border-radius: 8px;
    background: var(--bg-primary);
    color: var(--text-primary);
    font-size: 14px;
  }
}
.btn-primary {
  width: 100%;
  padding: 12px;
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  transition: opacity 0.2s;
  &:hover { opacity: 0.9; }
}
</style>
