<template>
  <header class="header">
    <div class="header__promo">
      <a href="/" class="header__promo-link">Получите 25% скидку при покупке всей капсульной коллекции</a>
      <a href="/" class="header__promo-link">Подпишитесь на нас и получите 15% скидку на первый заказ</a>
    </div>
    <div class="header__body">
      <div class="header__body-inner container">
        <router-link to="/" class="header-logo">
          <img
            src="@/assets/images/Logo.png"
            alt="Логотип детского магазина"
            class="header-logo-image"
            width="35"
            height="60"
          />
        </router-link>
        <nav class="header-menu">
          <ul class="header-menu-list">
            <li v-for="item in menuItems" :key="item.text" class="header-menu-item" 
                @mouseenter="item.children && (isShopDropdownOpen = true)"
                @mouseleave="item.children && (isShopDropdownOpen = false)">
              <div v-if="item.children" class="dropdown-container">
                <span class="header-menu-link">{{ item.text }}</span>
                <ul v-show="isShopDropdownOpen" class="dropdown-menu">
                  <li v-for="child in item.children" :key="child.text">
                    <router-link v-if="child.to" :to="child.to" class="dropdown-link">{{ child.text }}</router-link>
                  </li>
                </ul>
              </div>
              <router-link v-else-if="item.to" :to="item.to" class="header-menu-link">
                {{ item.text }}
              </router-link>
              <a v-else href="/" class="header-menu-link">{{ item.text }}</a>
            </li>
          </ul>
        </nav>
        <div class="header__controls">
          <form class="search-widget" @submit.prevent="submitSearch">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.8611 14.2008L10.7151 10.0524C11.6314 8.98822 12.1869 7.60541 12.1869 6.09369C12.1869 2.73274 9.4541 0 6.09345 0C2.73264 0.000110133 0 2.73302 0 6.09369C0 9.45463 2.73281 12.1874 6.09345 12.1874C7.60517 12.1874 8.98793 11.6318 10.052 10.7155L14.198 14.8617C14.2917 14.9531 14.4111 15 14.5306 15C14.6502 15 14.7696 14.9531 14.8611 14.8617C15.0463 14.6788 15.0463 14.3837 14.8611 14.2008L14.8611 14.2008ZM6.09308 11.2501C3.25021 11.2501 0.936827 8.93676 0.936827 6.09369C0.936827 3.25042 3.25012 0.93723 6.09308 0.93723C8.93596 0.93723 11.2493 3.25062 11.2493 6.09369C11.2495 8.93639 8.93616 11.2501 6.09308 11.2501Z" fill="white"/>
            </svg>
            <input v-model="searchQuery" type="search" class="search-input" placeholder="Поиск" />
          </form>
          <router-link v-if="authStore.isAdmin" to="/admin" class="cart-widget cart-widget--admin">
            Админ
          </router-link>
          <router-link v-if="authStore.isAuthenticated" to="/" class="cart-widget" @click.prevent="authStore.logout()">
            Выйти
          </router-link>
          <router-link v-else to="/login" class="cart-widget">Войти</router-link>
          <router-link to="/cart" class="cart-widget">
            (КОРЗИНА {{ cartCountDisplay }})
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import type { RouteLocationRaw } from 'vue-router'

interface MenuItem {
  text: string
  to?: RouteLocationRaw
  children?: MenuItem[]
}

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()
const isShopDropdownOpen = ref(false)
const searchQuery = ref('')

function submitSearch() {
  router.push({ name: 'Shop', query: { q: searchQuery.value } })
}

const menuItems: MenuItem[] = [
  {
    text: 'Магазин +',
    children: [
      { text: 'Футболки', to: { name: 'Shop', query: { category: 'tshirts' } } },
      { text: 'Брюки', to: { name: 'Shop', query: { category: 'pants' } } },
      { text: 'Комбинезоны', to: { name: 'Shop', query: { category: 'jumpsuits' } } },
      { text: 'Шапки', to: { name: 'Shop', query: { category: 'hats' } } },
      { text: 'Вся коллекция', to: { name: 'Shop', query: { category: 'all' } } }
    ]
  },
  { text: 'Наша команда', to: '/our-team' },
  { text: 'Наше влияние', to: '/our-impact' },
  { text: 'Подарочные карты', to: '/gift-card' },
  { text: 'Частые вопросы', to: '/faq' },
  { text: 'Блог', to: '/journal' },
  { text: 'Контакты', to: '/contacts' }
]

const cartCountDisplay = computed(() => {
  return cartStore.itemCount.toString().padStart(2, '0')
})
</script>

<style scoped>
.header {
  display: flex;
  flex-direction: column;
  width: 100%;
  color: var(--color-white);
  position: relative;
  z-index: 10;
}

.header__promo {
  background-color: var(--color-green);
  color: var(--color-white);
  text-align: center;
  padding: 10px;
  font-size: 0.9em;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  gap: 12px;
}

.header__promo-link:hover {
  color: #cccccc;
}

.header__promo-link:not(:last-child) {
  padding-right: 12px;
  border-right: 1px solid rgb(225, 225, 225, 0.5);
}

.header__body-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-block: 10px;
}

.header-logo-image {
  width: 35px;
  height: 60px;
}

.header-menu-list {
  display: flex;
  column-gap: 50px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.header-menu-link {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  letter-spacing: 0.5px;
  color: var(--color-white);
}

.header-menu-link:hover {
  color: #cccccc;
}

.header__controls {
  display: flex;
  column-gap: 30px;
}

.search-widget {
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.search-widget:hover {
  color: #cccccc;
}

.search-input {
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.5);
  color: var(--color-white);
  font: inherit;
  width: 90px;
  outline: none;
  padding: 2px 0;
}

.search-input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.cart-widget {
  text-decoration: none;
  cursor: pointer;
  color: var(--color-white);
}

.cart-widget:hover {
  color: #cccccc;
}

.dropdown-container {
  position: relative;
  cursor: pointer;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: var(--color-white);
  min-width: 200px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  padding: 10px 0;
  list-style: none;
  margin: 0;
  z-index: 100;
}

.dropdown-menu li {
  padding: 0;
}

.dropdown-link {
  display: block;
  padding: 10px 20px;
  color: var(--color-green);
  text-decoration: none;
  transition: background 0.2s;
}

.dropdown-link:hover {
  background: var(--color-fon);
}
</style>
