<template>
  <div class="shop-page">
    <AppHeader />
    <main class="shop container">
      <header class="shop__header">
        <p class="shop__subtitle">ДАВАЙТЕ СДЕЛАЕМ ПОКУПКИ</p>
        <h1 class="shop__title">Магазин</h1>
      </header>

      <div class="shop__toolbar">
        <ul class="shop__filters">
          <li v-for="cat in categories" :key="cat.slug">
            <button
              class="shop__filter"
              :class="{ active: activeCategory === cat.slug }"
              @click="setCategory(cat.slug)"
            >
              {{ cat.title }}
            </button>
          </li>
        </ul>
        <input
          v-model="search"
          type="search"
          class="shop__search"
          placeholder="Поиск товаров…"
        />
      </div>

      <div v-if="visibleProducts.length" class="shop__grid">
        <article v-for="product in visibleProducts" :key="product.id" class="card">
          <div class="card__image">
            <img :src="product.image" :alt="product.name" />
          </div>
          <div class="card__body">
            <h3 class="card__name">{{ product.name }}</h3>
            <p class="card__price">{{ product.price.toFixed(2) }} USD</p>
            <div class="card__sizes">
              <button
                v-for="size in product.sizes"
                :key="size"
                class="card__size"
                :class="{ active: selectedSizes[product.id] === size }"
                @click="selectedSizes[product.id] = size"
              >
                {{ size }}
              </button>
            </div>
            <button class="card__add" @click="addToCart(product)">В корзину</button>
          </div>
        </article>
      </div>
      <p v-else class="shop__empty">Ничего не найдено.</p>
    </main>
    <Transition name="flash">
      <div v-if="flash" class="shop__flash">{{ flash }}</div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import { categories } from '@/data/products'
import { useCartStore } from '@/stores/cart'
import { useProductsStore } from '@/stores/products'
import type { Product } from '@/types'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const productsStore = useProductsStore()

const activeCategory = ref<string>((route.query.category as string) || 'all')
const search = ref<string>((route.query.q as string) || '')
const selectedSizes = reactive<Record<string, string>>({})

watch(
  () => route.query,
  (q) => {
    activeCategory.value = (q.category as string) || 'all'
    search.value = (q.q as string) || ''
  }
)

function setCategory(slug: string) {
  activeCategory.value = slug
  router.replace({ name: 'Shop', query: { ...route.query, category: slug } })
}

const visibleProducts = computed(() => {
  let list = productsStore.getByCategory(activeCategory.value)
  const q = search.value.trim().toLowerCase()
  if (q) list = list.filter((p) => p.name.toLowerCase().includes(q))
  return list
})

function addToCart(product: Product) {
  const size = selectedSizes[product.id] || product.sizes[0]
  cartStore.addItem({
    ...product,
    size,
    quantity: 1
  })
  // small feedback
  flash.value = `${product.name} (${size}) добавлен в корзину`
  clearTimeout(flashTimer)
  flashTimer = window.setTimeout(() => (flash.value = ''), 2500)
}

const flash = ref('')
let flashTimer = 0
</script>

<style scoped>
.shop {
  padding: 60px 0 100px;
  min-height: 80vh;
}

.shop__header {
  text-align: center;
  margin-bottom: 40px;
  color: var(--color-green);
}

.shop__subtitle {
  letter-spacing: 0.1em;
  font-size: 16px;
  margin-bottom: 8px;
}

.shop__title {
  font-family: var(--font-family-accent);
  font-size: 56px;
}

.shop__toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 40px;
}

.shop__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.shop__filter {
  background: transparent;
  border: 1px solid var(--color-green);
  color: var(--color-green);
  padding: 8px 18px;
  border-radius: 30px;
  cursor: pointer;
  text-transform: uppercase;
  font-size: 13px;
  transition: all 0.2s;
}

.shop__filter:hover,
.shop__filter.active {
  background: var(--color-green);
  color: #fff;
}

.shop__search {
  padding: 10px 16px;
  border: 1px solid var(--color-gray);
  border-radius: 30px;
  min-width: 220px;
  font-size: 14px;
}

.shop__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 30px;
}

.card {
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
}

.card__image {
  aspect-ratio: 3 / 4;
  background: var(--color-fon);
}

.card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card__body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}

.card__name {
  color: var(--color-green);
  font-size: 16px;
}

.card__price {
  color: var(--color-orange);
  font-weight: 600;
}

.card__sizes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.card__size {
  border: 1px solid var(--color-gray);
  background: #fff;
  border-radius: 6px;
  padding: 4px 8px;
  font-size: 12px;
  cursor: pointer;
}

.card__size.active {
  background: var(--color-green);
  color: #fff;
  border-color: var(--color-green);
}

.card__add {
  margin-top: auto;
  background: var(--color-orange);
  color: #fff;
  border: none;
  border-radius: 30px;
  padding: 12px;
  cursor: pointer;
  text-transform: uppercase;
  font-size: 13px;
  transition: background 0.2s;
}

.card__add:hover {
  background: #b87932;
}

.shop__empty {
  text-align: center;
  color: var(--color-green);
  padding: 60px 0;
}

.shop__flash {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--color-green);
  color: #fff;
  padding: 14px 24px;
  border-radius: 30px;
  z-index: 1000;
}
</style>
