import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/Home/Home.vue')
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/About/About.vue')
    },
    {
      path: '/skills',
      name: 'skills',
      component: () => import('../views/Skills/Skills.vue')
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../views/Projects/Projects.vue')
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/Contact/Contact.vue')
    }
  ]
})

export default router
