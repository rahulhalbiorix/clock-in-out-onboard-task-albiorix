<template>
  <nav class="sidebar">
    <ul>
      <li>
        <router-link :to="{ name: 'home' }">
          <i class="fas fa-home"></i>
          <span>Home</span>
        </router-link>
      </li>

      <li>
        <router-link :to="{ name: 'LogHistory' }">
          <i class="fas fa-history"></i>
          <span>Log History</span>
        </router-link>
      </li>
      <li>
        <router-link :to="{ name: 'Task' }">
          <i class="fas fa-tasks"></i>
          <span>Task</span>
        </router-link>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 220px;
  height: 100%;
  background-color: #202435;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  padding-top: 60px; /* to align with top navbar */
  z-index: 1000;
}

.sidebar ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar li {
  margin: 10px 0;
}

.sidebar a {
  display: flex;
  align-items: center;
  color: #bfc7d5;
  text-decoration: none;
  font-weight: 500;
  font-size: 15px;
  padding: 12px 20px;
  transition: all 0.3s ease;
}

.sidebar a:hover {
  background-color: #2f3549;
  color: #ffffff;
  border-left: 4px solid #42b983;
}

.sidebar a.router-link-exact-active {
  background-color: #2f3549;
  color: #42b983;
  border-left: 4px solid #42b983;
}

.sidebar i {
  margin-right: 12px;
  font-size: 18px;
}
</style>
