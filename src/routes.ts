import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'

const routes: Array<RouteRecordRaw> = [
  {
    // Любой не найденный путь приведет к NotFound
    path: '/:pathMatch(.*)*',
    redirect: 'notFound',
  },
  {
    path: '/',
    name: 'main',
    component: AppLayout,
    children: [
      {
        path: 'meditation',
        name: 'meditation',
        component: () => import('./pages/Meditation.vue'),
      },
      {
        path: 'statistic',
        name: 'statistic',
        component: () => import('./pages/Statistic.vue'),
      },
    ],
  },
  {
    path: '/auth',
    name: 'auth',
    component: () => import('./layouts/AuthLayout.vue'),
    children: [
      {
        path: 'login',
        name: 'login',
        component: () => import('./pages/Login.vue'),
      },
      {
        path: 'signup',
        name: 'signup',
        component: () => import('./pages/Signup.vue'),
      },
    ],
  },
  {
    path: 'notFound',
    name: 'notFound',
    component: () => import('./pages/NotFound.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
