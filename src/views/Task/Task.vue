<template>
  <main class="main-content p-4">
    <h1 class="text-xl font-semibold mb-4">Completed Tasks</h1>

    <ul class="space-y-2" style="margin-right: 23%">
      <li
        v-for="(task, index) in store.completedTask"
        :key="index"
        class="flex items-center space-x-3 p-3 bg-green-50 rounded-lg shadow-sm border border-green-200"
      >
        <input type="checkbox" checked disabled class="h-5 w-5 rounded-full text-green-600" />
        <span class="line-through text-gray-600">{{ task.text }}</span>
      </li>
    </ul>
  </main>
</template>

<script lang="ts" setup>
import { useUserAuthStore } from '@/stores/userAuth'

const store = useUserAuthStore()
</script>
