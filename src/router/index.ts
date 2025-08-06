import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: { name: 'home' },
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('../views/Auth/Login.vue'),
    },
    {
      path: '/signup',
      name: 'SignUp',
      component: () => import('../views/Auth/SignUp.vue'),
    },
    {
      path: '/logHistory',
      name: 'LogHistory',
      component: () => import('../views/LogHistory/LogHistory.vue'),
      meta: { requiresAuth: true },
    },
    {
      path: '/task',
      name: 'Task',
      component: () => import('../views/Task/Task.vue'),
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth) {
    if (token) {
      next()
    } else {
      next('login')
    }
  } else {
    if (to.name == 'Login' || to.name == 'SignUp') {
      if (token) {
        next('/')
      } else {
        next()
      }
    } else {
      next()
    }
  }
})

export default router
