<template>
  <aside class="sidebar" :class="{ collapsed: collapsed }">
    <div class="sidebar-header">
      <h2>Horizon</h2>
    </div>
    <nav class="sidebar-nav">
      <router-link v-for="item in menuItems" :key="item.path" :to="item.path" class="nav-item">
        <i :class="item.icon"></i>
        <span>{{ item.label }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const collapsed = ref(false)

const menuItems = [
  { path: '/', label: 'Dashboard', icon: 'fas fa-home' },
  { path: '/analytics', label: 'Analytics', icon: 'fas fa-chart-bar' },
  { path: '/users', label: 'Users', icon: 'fas fa-users' },
  { path: '/settings', label: 'Settings', icon: 'fas fa-cog' },
]
</script>

<style scoped lang="scss">
.sidebar {
  width: 260px;
  background: var(--sidebar-bg);
  border-right: 1px solid var(--border-color);
  transition: all 0.3s ease;
  
  &.collapsed { width: 64px; }
  
  .sidebar-header {
    padding: 20px;
    border-bottom: 1px solid var(--border-color);
    h2 { color: var(--primary-color); margin: 0; }
  }
  
  .nav-item {
    display: flex;
    align-items: center;
    padding: 12px 20px;
    color: var(--text-secondary);
    text-decoration: none;
    transition: all 0.2s;
    gap: 12px;
    
    &:hover, &.router-link-active {
      background: var(--hover-bg);
      color: var(--primary-color);
    }
  }
}
</style>
