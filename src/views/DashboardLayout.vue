<template>
  <div class="app-shell" :class="{ dark: themeStore.isDark }">
    <Sidebar />
    <div class="main-area">
      <TopBar />
      <div class="content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Sidebar from '@/components/common/Sidebar.vue'
import TopBar from '@/components/common/TopBar.vue'
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()
</script>
