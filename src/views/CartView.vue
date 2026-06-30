<template>
  <div class="cart-page">
    <div class="container">
      <h1>Корзина</h1>
      
      <div v-if="cartStore.items.length === 0" class="cart-empty">
        <p>Корзина пуста</p>
        <router-link to="/" class="back-button">Перейти в магазин</router-link>
      </div>
      
      <div v-else class="cart-content">
        <div class="cart-items">
          <div v-for="item in cartStore.items" :key="item.id + item.size" class="cart-item">
            <img :src="item.image" :alt="item.name" class="cart-item-image" />
            <div class="cart-item-info">
              <h3>{{ item.name }}</h3>
              <p>Размер: {{ item.size }}</p>
              <p>Цена: ${{ item.price.toFixed(2) }}</p>
            </div>
            <div class="cart-item-controls">
              <button @click="decreaseQuantity(item)" class="quantity-button">-</button>
              <span>{{ item.quantity }}</span>
              <button @click="increaseQuantity(item)" class="quantity-button">+</button>
              <button @click="removeItem(item)" class="remove-button">Удалить</button>
            </div>
          </div>
        </div>
        
        <div class="cart-summary">
          <div class="summary-row">
            <span>Товаров:</span>
            <span>{{ cartStore.itemCount }}</span>
          </div>
          <div class="summary-row total">
            <span>Итого:</span>
            <span>${{ cartStore.total.toFixed(2) }}</span>
          </div>
          <button @click="checkout" class="checkout-button">Оформить заказ</button>
          <button @click="cartStore.clearCart()" class="clear-button">Очистить корзину</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '@/stores/cart'
import type { CartItem } from '@/types'

const cartStore = useCartStore()

function increaseQuantity(item: CartItem) {
  cartStore.updateQuantity(item.id, item.size, item.quantity + 1)
}

function decreaseQuantity(item: CartItem) {
  cartStore.updateQuantity(item.id, item.size, item.quantity - 1)
}

function removeItem(item: CartItem) {
  cartStore.removeItem(item.id, item.size)
}

function checkout() {
  alert('Заказ оформлен! (демо)')
  cartStore.clearCart()
}
</script>

<style scoped>
.cart-page {
  padding: 80px 0;
  min-height: 100vh;
  background-color: var(--color-fon);
}

h1 {
  color: var(--color-green);
  margin-bottom: 40px;
  text-align: center;
}

.cart-empty {
  text-align: center;
  padding: 60px 0;
  color: var(--color-green);
}

.back-button {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 24px;
  background-color: var(--color-orange);
  color: white;
  border-radius: var(--border-radius);
  text-decoration: none;
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 40px;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cart-item {
  display: flex;
  gap: 20px;
  background: white;
  padding: 20px;
  border-radius: 12px;
  align-items: center;
}

.cart-item-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
}

.cart-item-info {
  flex: 1;
  color: var(--color-green);
}

.cart-item-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quantity-button {
  width: 32px;
  height: 32px;
  border: 1px solid var(--color-gray);
  background: white;
  border-radius: 4px;
  cursor: pointer;
}

.remove-button {
  padding: 8px 16px;
  background: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.cart-summary {
  background: white;
  padding: 24px;
  border-radius: 12px;
  height: fit-content;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  color: var(--color-green);
}

.summary-row.total {
  font-size: 1.2em;
  font-weight: bold;
  border-top: 1px solid var(--color-gray);
  margin-top: 12px;
  padding-top: 20px;
}

.checkout-button {
  width: 100%;
  margin-top: 20px;
  padding: 14px;
  background-color: var(--color-orange);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  font-size: 16px;
  cursor: pointer;
}

.clear-button {
  width: 100%;
  margin-top: 10px;
  padding: 14px;
  background-color: transparent;
  color: var(--color-green);
  border: 1px solid var(--color-green);
  border-radius: var(--border-radius);
  font-size: 16px;
  cursor: pointer;
}
</style>
