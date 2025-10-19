import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import { useAuthStore } from '@/stores/auth.store.ts'

const index: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'main',
    component: AppLayout,
    children: [
      {
        path: 'meditation',
        component: () => import('@/pages/main/MainMeditationPage.vue'),
        children: [
          {
            path: '',
            name: 'meditation',
            component: () => import('@/components/main/meditation/MainMeditation.vue'),
          },
          {
            path: 'player/:id',
            name: 'player',
            component: () => import('@/components/main/meditation/MeditationPlayer.vue'),
            props: (route) => ({ id: Number(route.params.id) }),
          },
        ],
      },
      {
        path: 'statistic',
        name: 'statistic',
        component: () => import('../pages/main/MainStatistic.vue'),
      },
    ],
  },
  {
    path: '/auth',
    name: 'auth',
    component: () => import('@/layouts/AuthLayout.vue'),
    children: [
      {
        path: '',
        name: 'welcome',
        component: () => import('@/pages/auth/AuthWelcome.vue'),
      },
      {
        path: 'login',
        name: 'login',
        component: () => import('@/pages/auth/AuthLogin.vue'),
      },
      {
        path: 'signup',
        name: 'signup',
        component: () => import('@/pages/auth/AuthSignUp.vue'),
      },
    ],
  },
  {
    path: '/not-found',
    name: 'not-found',
    component: () => import('@/pages/NotFound.vue'),
  },
  {
    // Любой не найденный путь приведет к NotFound
    path: '/:pathMatch(.*)*',
    redirect: { name: 'main' },
  },
]

// Публичные страницы
const PUBLIC_PAGES = new Set(['login','signup','welcome',])

const router = createRouter({
  history: createWebHistory(),
  routes: index,
})

router.beforeEach((to) => {
  const authStore = useAuthStore()
  const isAuthed = Boolean(authStore.getToken)
  const isPublic = to.matched.some(r => r.name && PUBLIC_PAGES.has(String(r.name)))

  // Если не авторизован или не публичная страница
  if (!isAuthed && !isPublic) {
    return { name: 'welcome' }
  }
})

export default router
