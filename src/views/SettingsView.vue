<template>
  <div class="settings-view">
    <h1>Settings</h1>
    <div class="settings-section">
      <h3>Appearance</h3>
      <div class="setting-item">
        <span>Dark Mode</span>
        <button @click="themeStore.toggle()" class="toggle-btn" :class="{ active: themeStore.isDark }">
          <div class="toggle-knob"></div>
        </button>
      </div>
    </div>
    <div class="settings-section">
      <h3>Notifications</h3>
      <div v-for="notif in notifications" :key="notif.key" class="setting-item">
        <span>{{ notif.label }}</span>
        <input type="checkbox" v-model="notif.enabled" />
      </div>
    </div>
    <div class="settings-section">
      <h3>Account</h3>
      <button class="btn-danger">Delete Account</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
const notifications = reactive([
  { key: 'email', label: 'Email Notifications', enabled: true },
  { key: 'push', label: 'Push Notifications', enabled: false },
])
</script>
