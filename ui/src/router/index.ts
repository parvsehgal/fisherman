import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DashboardView from '../views/DashboardView.vue'
import Login from '../components/Login.vue'
import Register from '../components/Register.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/register',
      name: 'resgister',
      component: Register,
      meta: { guestOnly: true }
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
      meta: { guestOnly: true }
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardView,
      meta: { requireLogin: true }
    },
  ],
})

const fetchClient = async () => {
  try {
    const res = await fetch('http://localhost:3000/dashboard/health', {
      credentials: 'include',
    })
    if (!res.ok) return null
    const data = await res.json()
    return data.client ?? null
  } catch {
    return null
  }
}

export const auth = {
  client: null,
}

router.beforeEach(async (to) => {
  if (to.meta.requireLogin || to.meta.guestOnly) {
    auth.client = await fetchClient()
  }

  if (to.meta.requireLogin && !auth.client) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  if (to.meta.guestOnly && auth.client) {
    return { name: 'dashboard' }
  }

  return true
})

export default router
