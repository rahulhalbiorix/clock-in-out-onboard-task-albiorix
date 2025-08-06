<template>
  <div class="p-4 space-y-6">
    <div class="bg-white shadow rounded-lg p-6 border border-gray-200 mt-4 w-[80%] space-y-4">
      <div class="flex flex-col sm:flex-row justify-between items-center">
        <div class="text-center sm:text-left text-gray-700">
          <div class="text-lg sm:text-xl font-medium">Current Time</div>
          <div class="text-2xl font-bold text-blue-600 animate-pulse">{{ currentTime }}</div>
        </div>

        <div class="mt-4 sm:mt-0 text-center sm:text-right">
          <div class="text-lg font-medium text-gray-700 mb-1">Today's Date</div>
          <div class="text-xl font-semibold text-green-600">{{ currentDate }}</div>
        </div>
      </div>

      <div
        class="flex flex-col sm:flex-row justify-between items-center text-sm sm:text-base text-gray-700 mt-4 border-t pt-4 space-y-3 sm:space-y-0"
      >
        <span><strong>Gross Hours:</strong> {{ store.formattedGrossHours }}</span>
        <span><strong>Effective Hours:</strong> {{ store.formattedEffectiveHours }} </span>
      </div>

      <!-- *********** Task functionality ************* -->

      <div v-if="store.showToDoList">
        <div class="mt-6">
          <label for="task" class="block text-gray-700 font-medium mb-2">Today's Task</label>
          <input
            id="task"
            v-model="todaysTask"
            rows="4"
            placeholder="Write your tasks for today..."
            class="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded shadow m-2"
            @click="AddTask({ text: todaysTask, completed: false, id: Date.now() })"
          >
            Add Task
          </button>
          <button
            class="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded shadow m-2"
            @click="store.showToDoList = false"
          >
            Create To Dol List
          </button>
        </div>

        <div class="space-y-2">
          <div
            v-for="(task, index) in store.pendingTask"
            :key="task.id"
            class="flex items-center justify-between gap-4 p-4 bg-white rounded-xl shadow border border-gray-200"
          >
            <div class="flex items-center gap-3">
              <input
                type="checkbox"
                v-model="task.completed"
                class="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring focus:ring-blue-200"
                v-if="store.clockInVar === false"
              />
              <span
                :class="[
                  'text-base font-medium',
                  task.completed ? 'line-through text-gray-400' : 'text-gray-800',
                ]"
              >
                {{ task.text }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useUserAuthStore } from '@/stores/userAuth'

const currentTime = ref('')
const currentDate = ref('')
const todaysTask = ref('')

const store = useUserAuthStore()

function updateClock() {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

interface Task {
  text: string
  completed: boolean
  id: number
}

function AddTask(obj: Task) {
  if (todaysTask.value == '') return
  store.addTask(obj)
  todaysTask.value = ''
}

function formatDate(date: Date): string {
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

let timer: number

onMounted(() => {
  const now = new Date()
  currentDate.value = formatDate(now)
  updateClock()
  timer = setInterval(updateClock, 1000)
})

onBeforeUnmount(() => {
  clearInterval(timer)
})
</script>
