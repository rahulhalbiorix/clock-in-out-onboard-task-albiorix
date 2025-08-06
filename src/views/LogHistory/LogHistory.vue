<template>
  <main class="main-content">
    <!-- Log Table -->
    <div class="overflow-x-auto">
      <table
        class="mt-4 bg-slate-100 text-gray-700 text-sm sm:text-base md:text-lg rounded shadow w-[80%]"
      >
        <thead class="bg-gray-200 text-gray-800">
          <tr class="text-center">
            <th class="py-3 px-4">In</th>
            <th class="py-3 px-4">Out</th>
            <th class="py-3 px-4">Duration</th>
            <th class="py-3 px-4">Type</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(log, index) in store.logHistory"
            :key="index"
            class="border-b border-gray-300 text-center"
          >
            <td class="py-3 px-4 flex items-center justify-center gap-2">
              <EllipsisHorizontalCircleIcon
                class="text-blue-600 w-5"
                v-if="log.inTime != null && log.outTime == null"
              />
              <CheckCircleIcon v-else class="text-green-600 w-5"></CheckCircleIcon>
              {{ log.inTime }}
            </td>
            <td class="py-3 px-4">
              {{ log.inTime != null && log.outTime == null ? '---' : log.outTime }}
            </td>
            <td class="py-3 px-4">{{ log.duration }}</td>
            <td class="py-3 px-4">{{ log.type }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>
<script lang="ts" setup>
import { CheckCircleIcon, EllipsisHorizontalCircleIcon } from '@heroicons/vue/24/solid'
import { useUserAuthStore } from '@/stores/userAuth'

const store = useUserAuthStore()
</script>
