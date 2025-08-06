<template>
  <div class="navbar">
    <!-- Left Section: Action Buttons -->
    <div class="actions">
      <button
        class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow"
        @click="store.clockIn"
        :disabled="store.clockInVar"
      >
        Clock In
      </button>

      <button
        class="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded shadow"
        :disabled="!store.clockInVar || store.breakInVar"
        @click="store.clockOut"
      >
        Clock Out
      </button>
      <button
        class="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded shadow"
        :disabled="!store.clockInVar || store.breakInVar"
        @click="store.breakIn"
      >
        Break In
      </button>

      <button
        class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
        :disabled="!store.clockInVar || !store.breakInVar"
        @click="store.breakOut"
      >
        Break Out
      </button>
    </div>

    <!-- Right Section: User Info -->
    <div class="user-info">
      <span class="username">Elon Musk</span>
      <img class="profile-image" src="../assets/Images/men3.jpg" alt="Profile" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useUserAuthStore } from '@/stores/userAuth'

const store = useUserAuthStore()
</script>

<style scoped>
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background-color: gray;
}

.navbar {
  position: fixed;
  top: 0;
  left: 220px; /* Adjust for sidebar */
  right: 0;
  height: 60px;
  background-color: purple;
  display: flex;
  align-items: center;
  justify-content: space-between; /* Key change: space between left & right */
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 1001;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.user-info {
  display: flex;
  align-items: center;
}

.username {
  margin-right: 10px;
  font-weight: 500;
  color: #ffffff;
}

.profile-image {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #ddd;
}
</style>
