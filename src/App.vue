<template>
  <div class="app-layout">
    <HorizontalNavbar v-if="store.userLogged"></HorizontalNavbar>

    <div :class="{ 'main-area': store.userLogged }">
      <VerticalNavbar v-if="store.userLogged"></VerticalNavbar>

      <main :class="{ 'main-content': store.userLogged }">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import VerticalNavbar from './components/VerticalNavbar.vue'
import HorizontalNavbar from './components/HorizontalNavbar.vue'
import { useUserAuthStore } from './stores/userAuth'

const store = useUserAuthStore()
</script>

<style scoped>
.app-layout {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

.main-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-left: 220px; /* Sidebar width */
}

.main-content {
  flex: 1;
  padding: 20px;
  margin-top: 60px; /* Navbar height */
  overflow-y: auto;
}
</style>
