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
        name: 'meditation',
        component: () => import('@/pages/MainMeditation.vue'),
      },
      {
        path: 'statistic',
        name: 'statistic',
        component: () => import('../pages/MainStatistic.vue'),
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
        component: () => import('@/pages/AuthWelcome.vue'),
      },
      {
        path: 'login',
        name: 'login',
        component: () => import('@/pages/AuthLogin.vue'),
      },
      {
        path: 'signup',
        name: 'signup',
        component: () => import('@/pages/AuthSignUp.vue'),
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
