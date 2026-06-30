<template>
  <section class="shop-the-look">
    <div class="container">
      <div class="shop-the-look__header">
        <h2 class="shop-the-look__subtitle">ВАШ ИДЕАЛЬНЫЙ ВЫБОР</h2>
        <h1 class="shop-the-look__title">Выбери образ</h1>
      </div>

      <div ref="sliderRef" class="shop-the-look__slider">
        <div v-for="slide in slides" :key="slide.id" class="slide">
          <img :src="slide.image" :alt="slide.title" class="slide__bg">
          <div v-if="slide.products" class="slide__overlay">
            <div class="slide__products">
              <div v-for="product in slide.products" :key="product.id" class="product-item">
                <img :src="product.image" :alt="product.name">
                <div class="product-info">
                  <p>{{ product.name }}</p>
                  <p>{{ product.price || product.sizes }}</p>
                  <button @click="handleProductClick(product)">{{ product.buttonText }}</button>
                </div>
              </div>
            </div>
          </div>
          <div class="slide__footer">
            <p>{{ slide.title }}</p>
            <router-link to="/shop" class="view-products">ПОСМОТРЕТЬ ТОВАРЫ →</router-link>
          </div>
        </div>
      </div>

      <div class="slider-navigation">
        <button @click="scrollSlider(-370)" class="nav-btn prev">←</button>
        <button @click="scrollSlider(370)" class="nav-btn next">→</button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCartStore } from '@/stores/cart'
import { img } from '@/data/products'
import { useProductsStore } from '@/stores/products'

const productsStore = useProductsStore()

interface Product {
  id: string
  name: string
  image: string
  price?: string
  sizes?: string
  buttonText: string
}

interface Slide {
  id: string
  title: string
  image: string
  products?: Product[]
}

const sliderRef = ref<HTMLElement | null>(null)
const cartStore = useCartStore()

const slides: Slide[] = [
  {
    id: '1',
    title: 'Уютный стиль для игровой площадки',
    image: img('7frame/1.png')
  },
  {
    id: '2',
    title: 'Легкий пляжный стиль',
    image: img('7frame/2.png'),
    products: [
      {
        id: 'p1',
        name: 'Футболка Hamra Trees Navy',
        image: img('7frame/2__1.png'),
        sizes: '2-3, 3-4, 4-5, 5-6, 6-7, 7-8, 8-9, 9-10 лет',
        buttonText: 'Добавить'
      },
      {
        id: 'p2',
        name: 'Футболка Forest Green',
        image: img('7frame/2__2.png'),
        price: '32.00 USD',
        buttonText: 'Добавить'
      }
    ]
  },
  {
    id: '3',
    title: 'Необходимое для лесной школы',
    image: img('7frame/3.png'),
    products: [
      {
        id: 'p3',
        name: 'Футболка Sunrise',
        image: img('7frame/3__1.png'),
        sizes: '2-3, 3-4, 4-5, 5-6, 6-7, 7-8, 8-9, 9-10 лет',
        buttonText: 'Добавить'
      },
      {
        id: 'p4',
        name: 'Брюки Adventure Khaki',
        image: img('7frame/3__2.png'),
        price: '48.00 USD',
        buttonText: 'Добавить'
      }
    ]
  }
]

function scrollSlider(amount: number) {
  if (sliderRef.value) {
    sliderRef.value.scrollBy({ left: amount, behavior: 'smooth' })
  }
}

function handleProductClick(product: Product) {
  if (product.buttonText === 'Уведомить меня') {
    alert('Уведомление о поступлении отправлено!')
    return
  }
  const catalogItem = productsStore.getById(product.id)
  if (catalogItem) {
    cartStore.addItem({
      ...catalogItem,
      size: catalogItem.sizes[0],
      quantity: 1
    })
  } else {
    cartStore.addItem({
      id: product.id,
      name: product.name,
      price: product.price ? parseFloat(product.price.replace(' USD', '')) : 0,
      image: product.image,
      category: 'Одежда',
      sizes: ['One Size'],
      size: 'One Size',
      quantity: 1
    })
  }
  alert('Товар добавлен в корзину!')
}
</script>

<style scoped>
.shop-the-look {
  background: linear-gradient(90deg, #fff 50%, #f8e1e1 50%);
  padding: 80px 0;
  position: relative;
}

.shop-the-look__header {
  text-align: center;
  margin-bottom: 40px;
}

.shop-the-look__subtitle {
  font-size: 1rem;
  color: var(--color-green);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin: 0 0 10px 0;
}

.shop-the-look__title {
  font-family: var(--font-family-accent);
  font-size: 4rem;
  color: var(--color-green);
  font-style: italic;
  margin: 0;
}

.shop-the-look__slider {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 20px 0;
  scrollbar-width: none;
}

.shop-the-look__slider::-webkit-scrollbar {
  display: none;
}

.slide {
  min-width: 350px;
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.slide__bg {
  width: 100%;
  height: 300px;
  object-fit: cover;
  display: block;
}

.slide__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(50, 100, 70, 0.7);
  padding: 20px;
  color: white;
}

.slide__products {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-bottom: 20px;
}

.product-item {
  display: flex;
  gap: 10px;
  align-items: center;
}

.product-item img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 5px;
}

.product-info {
  flex: 1;
}

.product-info p {
  margin: 0 0 5px 0;
  font-size: 0.875rem;
}

.product-info button {
  background: transparent;
  border: 1px solid white;
  color: white;
  padding: 4px 8px;
  font-size: 0.75rem;
  cursor: pointer;
  border-radius: 4px;
}

.slide__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: white;
}

.slide__footer p {
  margin: 0;
  font-size: 0.875rem;
  color: var(--color-green);
}

.view-products {
  color: var(--color-green);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: bold;
}

.view-products:hover {
  text-decoration: underline;
}

.slider-navigation {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 30px;
}

.nav-btn {
  background: rgba(255,255,255,0.8);
  border: none;
  padding: 10px 20px;
  font-size: 1.5rem;
  cursor: pointer;
  border-radius: 50%;
  transition: background 0.2s;
}

.nav-btn:hover {
  background: white;
}
</style>
