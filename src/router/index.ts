import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/shop',
    name: 'Shop',
    component: () => import('@/views/ShopView.vue')
  },
  {
    path: '/our-team',
    name: 'OurTeam',
    component: () => import('@/views/OurTeamView.vue')
  },
  {
    path: '/our-impact',
    name: 'OurImpact',
    component: () => import('@/views/OurImpactView.vue')
  },
  {
    path: '/gift-card',
    name: 'GiftCard',
    component: () => import('@/views/GiftCardView.vue')
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: () => import('@/views/FaqView.vue')
  },
  {
    path: '/journal',
    name: 'Journal',
    component: () => import('@/views/JournalView.vue')
  },
  {
    path: '/contacts',
    name: 'Contacts',
    component: () => import('@/views/ContactsView.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/RegisterView.vue')
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('@/views/CartView.vue')
  },
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('@/views/AdminView.vue'),
    meta: { requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router
