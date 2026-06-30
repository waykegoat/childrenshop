import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Product } from '@/types'
import { seedProducts } from '@/data/products'

const STORAGE_KEY = 'shop_products'

function generateId(): string {
  return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

export const useProductsStore = defineStore('products', () => {
  const items = ref<Product[]>([])

  function loadFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        items.value = JSON.parse(stored)
        return
      } catch (e) {
        console.error('Failed to parse products data', e)
      }
    }
    // first run — seed with the built-in catalog
    items.value = seedProducts.map((p) => ({ ...p }))
    saveToStorage()
  }

  function saveToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  const all = computed(() => items.value)

  function getById(id: string): Product | undefined {
    return items.value.find((p) => p.id === id)
  }

  function getByCategory(slug: string): Product[] {
    if (!slug || slug === 'all') return items.value
    return items.value.filter((p) => p.category === slug)
  }

  function search(query: string): Product[] {
    const q = query.trim().toLowerCase()
    if (!q) return items.value
    return items.value.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description ?? '').toLowerCase().includes(q)
    )
  }

  function addProduct(data: Omit<Product, 'id'>): Product {
    const product: Product = { ...data, id: generateId() }
    items.value.unshift(product)
    saveToStorage()
    return product
  }

  function updateProduct(id: string, data: Partial<Omit<Product, 'id'>>) {
    const index = items.value.findIndex((p) => p.id === id)
    if (index > -1) {
      items.value[index] = { ...items.value[index], ...data }
      saveToStorage()
    }
  }

  function deleteProduct(id: string) {
    items.value = items.value.filter((p) => p.id !== id)
    saveToStorage()
  }

  function resetToSeed() {
    items.value = seedProducts.map((p) => ({ ...p }))
    saveToStorage()
  }

  loadFromStorage()

  return {
    items,
    all,
    getById,
    getByCategory,
    search,
    addProduct,
    updateProduct,
    deleteProduct,
    resetToSeed
  }
})
