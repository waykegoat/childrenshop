<template>
  <div class="admin">
    <aside class="admin__sidebar">
      <router-link to="/" class="admin__logo">TREEHOUSE</router-link>
      <p class="admin__role">Панель администратора</p>
      <nav class="admin__nav">
        <button :class="{ active: tab === 'products' }" @click="tab = 'products'">
          Товары <span class="badge">{{ productsStore.items.length }}</span>
        </button>
        <button :class="{ active: tab === 'stats' }" @click="tab = 'stats'">
          Статистика
        </button>
      </nav>
      <div class="admin__user">
        <span>{{ authStore.user?.name }}</span>
        <button class="admin__logout" @click="logout">Выйти</button>
      </div>
    </aside>

    <main class="admin__main">
      <!-- PRODUCTS -->
      <section v-if="tab === 'products'">
        <div class="admin__head">
          <h1>Управление товарами</h1>
          <div class="admin__head-actions">
            <button class="btn btn--ghost" @click="resetCatalog">Сбросить каталог</button>
            <button class="btn btn--primary" @click="openCreate">+ Добавить товар</button>
          </div>
        </div>

        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr>
                <th>Фото</th>
                <th>Название</th>
                <th>Категория</th>
                <th>Цена</th>
                <th>Размеры</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in productsStore.items" :key="p.id">
                <td>
                  <img :src="p.image" :alt="p.name" class="table__thumb" />
                </td>
                <td>{{ p.name }}</td>
                <td>{{ categoryTitle(p.category) }}</td>
                <td>{{ p.price.toFixed(2) }} $</td>
                <td class="table__sizes">{{ p.sizes.join(', ') }}</td>
                <td class="table__actions">
                  <button class="link" @click="openEdit(p)">Изменить</button>
                  <button class="link link--danger" @click="confirmDelete(p)">Удалить</button>
                </td>
              </tr>
              <tr v-if="!productsStore.items.length">
                <td colspan="6" class="table__empty">Товаров пока нет</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- STATS -->
      <section v-else>
        <div class="admin__head"><h1>Статистика</h1></div>
        <div class="stats">
          <div class="stat-card">
            <span class="stat-card__value">{{ productsStore.items.length }}</span>
            <span class="stat-card__label">Всего товаров</span>
          </div>
          <div class="stat-card">
            <span class="stat-card__value">{{ categoriesUsed }}</span>
            <span class="stat-card__label">Категорий</span>
          </div>
          <div class="stat-card">
            <span class="stat-card__value">{{ avgPrice }} $</span>
            <span class="stat-card__label">Средняя цена</span>
          </div>
          <div class="stat-card">
            <span class="stat-card__value">{{ totalValue }} $</span>
            <span class="stat-card__label">Стоимость каталога</span>
          </div>
        </div>
        <div class="cat-breakdown">
          <h2>По категориям</h2>
          <div v-for="cat in categories.filter(c => c.slug !== 'all')" :key="cat.slug" class="cat-row">
            <span>{{ cat.title }}</span>
            <div class="cat-bar">
              <div
                class="cat-bar__fill"
                :style="{ width: barWidth(cat.slug) }"
              ></div>
            </div>
            <span class="cat-count">{{ countByCat(cat.slug) }}</span>
          </div>
        </div>
      </section>
    </main>

    <!-- MODAL FORM -->
    <div v-if="showForm" class="modal" @click.self="closeForm">
      <div class="modal__box">
        <h2>{{ editingId ? 'Редактировать товар' : 'Новый товар' }}</h2>
        <form class="form" @submit.prevent="submit">
          <label class="form__field">
            <span>Название</span>
            <input v-model="form.name" type="text" required />
          </label>

          <div class="form__row">
            <label class="form__field">
              <span>Цена ($)</span>
              <input v-model.number="form.price" type="number" min="0" step="0.01" required />
            </label>
            <label class="form__field">
              <span>Категория</span>
              <select v-model="form.category" required>
                <option v-for="cat in categories.filter(c => c.slug !== 'all')" :key="cat.slug" :value="cat.slug">
                  {{ cat.title }}
                </option>
              </select>
            </label>
          </div>

          <label class="form__field">
            <span>Размеры (через запятую)</span>
            <input v-model="form.sizesText" type="text" placeholder="2-3, 3-4, 4-5" required />
          </label>

          <label class="form__field">
            <span>Описание</span>
            <textarea v-model="form.description" rows="2"></textarea>
          </label>

          <label class="form__field">
            <span>Изображение</span>
            <input type="file" accept="image/*" @change="onFile" />
            <input v-model="form.image" type="text" placeholder="или вставьте URL изображения" />
          </label>

          <div v-if="form.image" class="form__preview">
            <img :src="form.image" alt="Предпросмотр" />
          </div>

          <p v-if="formError" class="form__error">{{ formError }}</p>

          <div class="form__actions">
            <button type="button" class="btn btn--ghost" @click="closeForm">Отмена</button>
            <button type="submit" class="btn btn--primary">
              {{ editingId ? 'Сохранить' : 'Добавить' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useProductsStore } from '@/stores/products'
import { categories } from '@/data/products'
import type { Product } from '@/types'

const router = useRouter()
const authStore = useAuthStore()
const productsStore = useProductsStore()

const tab = ref<'products' | 'stats'>('products')

const showForm = ref(false)
const editingId = ref<string | null>(null)
const formError = ref('')

const form = reactive({
  name: '',
  price: 0,
  category: 'tshirts',
  sizesText: '',
  description: '',
  image: ''
})

function resetForm() {
  form.name = ''
  form.price = 0
  form.category = 'tshirts'
  form.sizesText = ''
  form.description = ''
  form.image = ''
  formError.value = ''
}

function openCreate() {
  editingId.value = null
  resetForm()
  showForm.value = true
}

function openEdit(p: Product) {
  editingId.value = p.id
  form.name = p.name
  form.price = p.price
  form.category = p.category
  form.sizesText = p.sizes.join(', ')
  form.description = p.description ?? ''
  form.image = p.image
  formError.value = ''
  showForm.value = true
}

function closeForm() {
  showForm.value = false
}

function onFile(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    form.image = reader.result as string
  }
  reader.readAsDataURL(file)
}

function submit() {
  const sizes = form.sizesText
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  if (!form.name.trim()) return (formError.value = 'Укажите название')
  if (form.price <= 0) return (formError.value = 'Цена должна быть больше 0')
  if (!sizes.length) return (formError.value = 'Укажите хотя бы один размер')
  if (!form.image) return (formError.value = 'Добавьте изображение')

  const payload = {
    name: form.name.trim(),
    price: Number(form.price),
    category: form.category,
    sizes,
    description: form.description.trim(),
    image: form.image
  }

  if (editingId.value) {
    productsStore.updateProduct(editingId.value, payload)
  } else {
    productsStore.addProduct(payload)
  }
  showForm.value = false
}

function confirmDelete(p: Product) {
  if (confirm(`Удалить товар «${p.name}»?`)) {
    productsStore.deleteProduct(p.id)
  }
}

function resetCatalog() {
  if (confirm('Сбросить каталог к исходному набору товаров?')) {
    productsStore.resetToSeed()
  }
}

function categoryTitle(slug: string) {
  return categories.find((c) => c.slug === slug)?.title ?? slug
}

function logout() {
  authStore.logout()
  router.push('/')
}

// stats
const categoriesUsed = computed(
  () => new Set(productsStore.items.map((p) => p.category)).size
)
const avgPrice = computed(() => {
  if (!productsStore.items.length) return '0.00'
  const sum = productsStore.items.reduce((s, p) => s + p.price, 0)
  return (sum / productsStore.items.length).toFixed(2)
})
const totalValue = computed(() =>
  productsStore.items.reduce((s, p) => s + p.price, 0).toFixed(2)
)
function countByCat(slug: string) {
  return productsStore.items.filter((p) => p.category === slug).length
}
function barWidth(slug: string) {
  const max = Math.max(1, productsStore.items.length)
  return `${(countByCat(slug) / max) * 100}%`
}
</script>

<style scoped>
.admin {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
  background: var(--color-fon);
  font-family: var(--font-family-base);
}

.admin__sidebar {
  background: var(--color-green);
  color: #fff;
  padding: 30px 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.admin__logo {
  font-family: var(--font-family-accent);
  font-size: 26px;
  color: #fff;
  text-decoration: none;
  letter-spacing: 0.1em;
}

.admin__role {
  font-size: 13px;
  opacity: 0.8;
  margin: -16px 0 0;
}

.admin__nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.admin__nav button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: transparent;
  border: none;
  color: #fff;
  text-align: left;
  padding: 12px 14px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 15px;
  transition: background 0.2s;
}

.admin__nav button:hover,
.admin__nav button.active {
  background: rgba(255, 255, 255, 0.15);
}

.badge {
  background: var(--color-orange);
  border-radius: 20px;
  padding: 2px 9px;
  font-size: 12px;
}

.admin__user {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
}

.admin__logout {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.4);
  color: #fff;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
}

.admin__logout:hover {
  background: rgba(255, 255, 255, 0.1);
}

.admin__main {
  padding: 40px;
  overflow-x: auto;
}

.admin__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 16px;
}

.admin__head h1 {
  color: var(--color-green);
  font-size: 28px;
  margin: 0;
}

.admin__head-actions {
  display: flex;
  gap: 10px;
}

.btn {
  border: none;
  border-radius: 30px;
  padding: 11px 22px;
  cursor: pointer;
  font-size: 14px;
  transition: opacity 0.2s, background 0.2s;
}

.btn--primary {
  background: var(--color-orange);
  color: #fff;
}

.btn--primary:hover {
  background: #b87932;
}

.btn--ghost {
  background: #fff;
  color: var(--color-green);
  border: 1px solid var(--color-gray);
}

.table-wrap {
  background: #fff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: 14px 18px;
  text-align: left;
  border-bottom: 1px solid #eee;
  color: var(--color-green);
  font-size: 14px;
}

.table th {
  background: #f7f5f0;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.05em;
}

.table__thumb {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 8px;
}

.table__sizes {
  max-width: 220px;
  font-size: 12px;
  color: #888;
}

.table__actions {
  white-space: nowrap;
}

.table__empty {
  text-align: center;
  color: #999;
  padding: 40px;
}

.link {
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-green);
  text-decoration: underline;
  font-size: 13px;
  margin-right: 12px;
}

.link--danger {
  color: #d9534f;
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background: #fff;
  border-radius: 14px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
}

.stat-card__value {
  font-size: 34px;
  color: var(--color-orange);
  font-family: var(--font-family-accent);
}

.stat-card__label {
  color: var(--color-green);
  font-size: 14px;
}

.cat-breakdown {
  background: #fff;
  border-radius: 14px;
  padding: 26px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
}

.cat-breakdown h2 {
  color: var(--color-green);
  margin: 0 0 20px;
  font-size: 18px;
}

.cat-row {
  display: grid;
  grid-template-columns: 130px 1fr 40px;
  align-items: center;
  gap: 14px;
  margin-bottom: 14px;
  color: var(--color-green);
  font-size: 14px;
}

.cat-bar {
  background: #eee;
  border-radius: 20px;
  height: 12px;
  overflow: hidden;
}

.cat-bar__fill {
  background: var(--color-green);
  height: 100%;
  transition: width 0.3s;
}

.cat-count {
  text-align: right;
}

.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 1000;
}

.modal__box {
  background: #fff;
  border-radius: 16px;
  padding: 32px;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal__box h2 {
  color: var(--color-green);
  margin: 0 0 22px;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  color: var(--color-green);
}

.form__field input,
.form__field select,
.form__field textarea {
  padding: 10px 12px;
  border: 1px solid var(--color-gray);
  border-radius: 8px;
  font: inherit;
}

.form__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form__preview img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #eee;
}

.form__error {
  color: #d9534f;
  font-size: 14px;
  margin: 0;
}

.form__actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 6px;
}
</style>
