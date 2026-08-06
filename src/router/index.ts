import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { public: true },
    },
    {
      path: '/',
      name: 'dashboard',
      component: () => import('@/views/DashboardView.vue'),
    },
    {
      path: '/clientes',
      name: 'clientes',
      component: () => import('@/views/ClientListView.vue'),
    },
    {
      path: '/clientes/novo',
      name: 'cliente-novo',
      component: () => import('@/views/ClientFormView.vue'),
    },
    {
      path: '/clientes/:id',
      name: 'cliente-detalhe',
      component: () => import('@/views/ClientDetailView.vue'),
      props: true,
    },
    {
      path: '/clientes/:id/editar',
      name: 'cliente-editar',
      component: () => import('@/views/ClientFormView.vue'),
      props: true,
    },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()

  // Wait for the first Firebase auth check to resolve before deciding.
  if (auth.isLoading) {
    await new Promise<void>((resolve) => {
      const stop = setInterval(() => {
        if (!auth.isLoading) {
          clearInterval(stop)
          resolve()
        }
      }, 30)
    })
  }

  if (!to.meta.public && !auth.user) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.name === 'login' && auth.user) {
    return { name: 'dashboard' }
  }
  return true
})

export default router
