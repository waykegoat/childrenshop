<template>
  <div class="page">
    <AppHeader />
    <main class="main">
      <section class="page-section">
        <div class="container">
          <h1 class="page-title">Подарочные карты</h1>
          <p class="page-subtitle">Подарите устойчивый стиль</p>
          
          <div class="gift-cards">
            <div v-for="card in giftCards" :key="card.id" class="gift-card">
              <div class="gift-card__visual">
                <div class="gift-card__amount">{{ card.amount }}</div>
                <div class="gift-card__label">TREEHOUSE</div>
              </div>
              <div class="gift-card__details">
                <h3>{{ card.name }}</h3>
                <p class="gift-card__price">{{ card.price }}</p>
                <button class="gift-card__button">Добавить в корзину</button>
              </div>
            </div>
          </div>

          <div class="gift-info">
            <h2>Как это работает</h2>
            <ul>
              <li v-for="info in giftInfo" :key="info">{{ info }}</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'

interface GiftCard {
  id: string
  name: string
  amount: string
  price: string
}

const giftCards: GiftCard[] = [
  { id: '1', name: 'Цифровая подарочная карта', amount: '$25', price: '$25.00' },
  { id: '2', name: 'Цифровая подарочная карта', amount: '$50', price: '$50.00' },
  { id: '3', name: 'Цифровая подарочная карта', amount: '$100', price: '$100.00' },
  { id: '4', name: 'Цифровая подарочная карта', amount: '$200', price: '$200.00' }
]

const giftInfo = [
  'Выберите номинал подарочной карты',
  'Персонализируйте сообщением',
  'Отправьте мгновенно по email',
  'Получатель может делать покупки в любое время',
  'Без срока действия',
  'Действительно на все товары'
]
</script>

<style scoped>
.page-section {
  padding: 80px 0;
  min-height: calc(100vh - 160px);
}

.page-title {
  font-family: var(--font-family-accent);
  font-size: 64px;
  color: var(--color-green);
  margin-bottom: 10px;
  text-align: center;
}

.page-subtitle {
  font-size: 20px;
  color: var(--color-green);
  text-align: center;
  margin-bottom: 60px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.gift-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-bottom: 80px;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

.gift-card {
  background: var(--color-white);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.gift-card__visual {
  background: linear-gradient(135deg, var(--color-green) 0%, var(--color-beige) 100%);
  padding: 60px 20px;
  text-align: center;
  color: var(--color-white);
}

.gift-card__amount {
  font-family: var(--font-family-accent);
  font-size: 48px;
  margin-bottom: 10px;
}

.gift-card__label {
  font-size: 14px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.gift-card__details {
  padding: 30px;
  text-align: center;
}

.gift-card__details h3 {
  font-size: 20px;
  color: var(--color-green);
  margin: 0 0 10px 0;
}

.gift-card__price {
  font-size: 24px;
  color: var(--color-orange);
  margin: 0 0 20px 0;
  font-weight: 500;
}

.gift-card__button {
  background: var(--color-orange);
  color: var(--color-white);
  border: none;
  padding: 12px 30px;
  border-radius: var(--border-radius);
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: background 0.2s;
}

.gift-card__button:hover {
  background: #b87932;
}

.gift-info {
  max-width: 600px;
  margin: 0 auto;
  background: var(--color-white);
  padding: 40px;
  border-radius: var(--border-radius);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.gift-info h2 {
  font-size: 28px;
  color: var(--color-green);
  margin: 0 0 20px 0;
}

.gift-info ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.gift-info li {
  padding: 10px 0;
  color: var(--color-green);
  border-bottom: 1px solid var(--color-beige);
}

.gift-info li:last-child {
  border-bottom: none;
}
</style>
