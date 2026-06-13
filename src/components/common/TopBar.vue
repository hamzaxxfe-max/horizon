<template>
  <header class="topbar">
    <div class="topbar-left">
      <button @click="('toggle-sidebar')" class="menu-btn">
        <i class="fas fa-bars"></i>
      </button>
      <h3>{{ title }}</h3>
    </div>
    <div class="topbar-right">
      <button @click="themeStore.toggle()" class="icon-btn">
        <i :class="themeStore.isDark ? 'fas fa-sun' : 'fas fa-moon'"></i>
      </button>
      <div class="user-avatar">
        <img src="https://i.pravatar.cc/32" alt="User" />
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const themeStore = useThemeStore()
const route = useRoute()
const title = computed(() => route.name as string || 'Dashboard')
</script>
