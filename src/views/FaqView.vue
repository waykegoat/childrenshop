<template>
  <div class="page">
    <AppHeader />
    <main class="main">
      <section class="page-section">
        <div class="container">
          <h1 class="page-title">Частые вопросы</h1>
          <p class="page-subtitle">Часто задаваемые вопросы</p>
          
          <div class="faq-list">
            <div v-for="(faq, index) in faqs" :key="index" class="faq-item">
              <button class="faq-question" @click="toggleFaq(index)">
                <span>{{ faq.question }}</span>
                <span class="faq-icon">{{ expandedIndex === index ? '−' : '+' }}</span>
              </button>
              <div v-show="expandedIndex === index" class="faq-answer">
                {{ faq.answer }}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import AppHeader from '@/components/AppHeader.vue'

interface FAQ {
  question: string
  answer: string
}

const expandedIndex = ref<number | null>(null)

const faqs: FAQ[] = [
  {
    question: 'Какие материалы вы используете?',
    answer: 'Мы используем органический хлопок со сертификатом GOTS и лён со стандартом OEKO-TEX® STANDARD 100. Все материалы устойчиво получены и не содержат вредных химикатов.'
  },
  {
    question: 'Как ухаживать за одеждой TreeHouse?',
    answer: 'Наша одежда создана, чтобы служить долго. Стирать в холодной воде с подобными цветами, сушить на низкой температуре или вешать сушить. Гладить на низкой температуре при необходимости.'
  },
  {
    question: 'Какова ваша политика возврата?',
    answer: 'Мы принимаем возвраты в течение 30 дней с момента покупки. Вещи должны быть не надеты, не постираны и в оригинальной упаковке с бирками.'
  },
  {
    question: 'Осуществляете ли вы международную доставку?',
    answer: 'Да, мы доставляем в большинство стран мира. Стоимость и сроки доставки зависят от местоположения. Бесплатная доставка при заказах от $100.'
  },
  {
    question: 'Подходят ли ваши вещи по размеру?',
    answer: 'Наша одежда создана немного свободной для комфорта. Рекомендуем проверить нашу таблицу размеров для конкретных измерений. Если не уверены, выбирайте размер больше.'
  },
  {
    question: 'Как я могу отследить свой заказ?',
    answer: "Как только ваш заказ отправится, вы получите email с информацией для отслеживания. Вы также можете отслеживать заказ в панели вашего аккаунта."
  }
]

function toggleFaq(index: number) {
  expandedIndex.value = expandedIndex.value === index ? null : index
}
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

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: var(--color-white);
  border-radius: var(--border-radius);
  margin-bottom: 15px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.faq-question {
  width: 100%;
  padding: 25px 30px;
  background: none;
  border: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  color: var(--color-green);
  cursor: pointer;
  text-align: left;
}

.faq-question:hover {
  background: var(--color-fon);
}

.faq-icon {
  font-size: 24px;
  color: var(--color-orange);
  font-weight: bold;
}

.faq-answer {
  padding: 0 30px 25px 30px;
  color: var(--color-green);
  line-height: 1.6;
  font-size: 16px;
}
</style>
