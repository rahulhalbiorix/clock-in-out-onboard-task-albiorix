import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

interface Task {
  text: string
  completed: boolean
  id: number
}

interface LogEntry {
  inTime: string
  outTime: string | null
  duration: string
  type: 'Working' | 'Break'
}

export const useUserAuthStore = defineStore(
  'userAuth',
  () => {
    const userLogged = ref(false)
    const grossHours = ref(0)
    const effectiveHours = ref(0)

    const logHistory = ref<LogEntry[]>([])

    const toDoList = ref<Task[]>([])

    const clockInVar = ref(false)
    const breakInVar = ref(false)

    const clockInTime = ref<Date | null>(null)
    const clockOutTime = ref<Date | null>(null)
    const breakInTime = ref<Date | null>(null)
    const breakOutTime = ref<Date | null>(null)

    const showToDoList = ref<boolean>(false)

    function clockIn() {
      clockInTime.value = new Date()
      clockInVar.value = true
      showToDoList.value = true

      addLogEntry('Working', clockInTime.value, null)
    }

    function clockOut() {
      clockOutTime.value = new Date()
      clockInVar.value = false
      showToDoList.value = true

      if (clockInTime.value && clockOutTime.value) {
        addLogEntry('Working', clockInTime.value, clockOutTime.value)
      }

      calculateHours()
    }

    function breakIn() {
      breakInTime.value = new Date()
      breakInVar.value = true
    }

    function breakOut() {
      breakOutTime.value = new Date()
      breakInVar.value = false

      if (breakInTime.value && breakOutTime.value) {
        addLogEntry('Break', breakInTime.value, breakOutTime.value)
      }
    }

    function calculateHours() {
      if (clockInTime.value && clockOutTime.value) {
        const grossMs = clockOutTime.value.getTime() - clockInTime.value.getTime()

        if (grossHours.value) {
          grossHours.value = grossMs + grossHours.value
        } else {
          grossHours.value = grossMs
        }

        let breakMs = 0
        if (breakInTime.value && breakOutTime.value) {
          breakMs = breakOutTime.value.getTime() - breakInTime.value.getTime()
        } else {
          console.log('Break not recorded properly')
        }

        if (effectiveHours.value) {
          const previousEffective = effectiveHours.value || 0
          effectiveHours.value = grossMs - breakMs + previousEffective
        } else {
          effectiveHours.value = grossMs - breakMs
        }
      }
    }

    const formattedGrossHours = computed(() => timeFormate(grossHours.value))
    const formattedEffectiveHours = computed(() => timeFormate(effectiveHours.value))

    function timeFormate(ms: number) {
      const totalMinutes = Math.floor(ms / 60000)
      const hours = Math.floor(totalMinutes / 60)
      const minutes = totalMinutes % 60
      return `${hours}h ${minutes}m`
    }

    function formatTime(date: Date): string {
      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    }

    function formatDuration(ms: number): string {
      const minutes = Math.floor(ms / 60000)
      const hours = Math.floor(minutes / 60)
      const mins = minutes % 60
      return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}`
    }

    function addTask(payload: Task) {
      toDoList.value.push(payload)
    }

    const pendingTask = computed(() => {
      return toDoList.value.filter((obj) => obj.completed == false)
    })

    const completedTask = computed(() => {
      return toDoList.value.filter((obj) => obj.completed == true)
    })

    function addLogEntry(type: 'Working' | 'Break', inDate: Date, outDate: Date | null) {
      const durationMs = outDate ? outDate?.getTime() - inDate?.getTime() : 0
      const entry: LogEntry = {
        inTime: formatTime(inDate),
        outTime: outDate ? formatTime(outDate) : null,
        duration: formatDuration(durationMs),
        type,
      }

      if (inDate != null && outDate != null) {
        const findIndex = logHistory.value.findIndex(
          (obj) => obj.inTime != null && obj.outTime == null,
        )
        logHistory.value.splice(findIndex, 1, entry)
      } else {
        logHistory.value.unshift(entry)
      }
    }

    return {
      userLogged,
      clockInVar,
      breakInVar,
      clockInTime,
      clockOutTime,
      breakInTime,
      breakOutTime,
      grossHours,
      effectiveHours,
      clockIn,
      clockOut,
      breakIn,
      breakOut,
      calculateHours,
      formattedGrossHours,
      formattedEffectiveHours,
      addTask,
      toDoList,
      showToDoList,
      pendingTask,
      completedTask,
      logHistory,
    }
  },
  {
    persist: true,
  },
)
