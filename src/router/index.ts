import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'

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
            props: route => ({ id: Number(route.params.id) }),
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

const router = createRouter({
  history: createWebHistory(),
  routes: index,
})

export default router
