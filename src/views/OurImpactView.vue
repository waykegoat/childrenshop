<template>
  <div class="page">
    <AppHeader />
    <main class="main">
      <section class="page-section">
        <div class="container">
          <h1 class="page-title">Наше влияние</h1>
          <p class="page-subtitle">Вносим изменения, одна вещь за раз</p>
          
          <div class="impact-stats">
            <div v-for="stat in impactStats" :key="stat.id" class="stat-card">
              <div class="stat-card__number">{{ stat.number }}</div>
              <div class="stat-card__label">{{ stat.label }}</div>
            </div>
          </div>

          <div class="impact-content">
            <div v-for="section in impactSections" :key="section.id" class="impact-section">
              <h2>{{ section.title }}</h2>
              <p>{{ section.content }}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'

interface ImpactStat {
  id: string
  number: string
  label: string
}

interface ImpactSection {
  id: string
  title: string
  content: string
}

const impactStats: ImpactStat[] = [
  { id: '1', number: '50K+', label: 'Произведено вещей' },
  { id: '2', number: '100%', label: 'Органические материалы' },
  { id: '3', number: '15', label: 'Фабрики-партнеры' },
  { id: '4', number: '0', label: 'Детский труд' }
]

const impactSections: ImpactSection[] = [
  {
    id: '1',
    title: 'Устойчивые материалы',
    content: 'Мы используем органический хлопок со сертификатом GOTS и лён со стандартом OEKO-TEX® STANDARD 100. Наши материалы получены от поставщиков, которые разделяют нашу приверженность экологической ответственности.'
  },
  {
    id: '2',
    title: 'Этичное производство',
    content: 'Все наши фабрики-партнеры регулярно проходят аудит для обеспечения справедливой оплаты, безопасных условий труда и отсутствия детского труда. Мы верим в прозрачность всей нашей цепочки поставок.'
  },
  {
    id: '3',
    title: 'Сокращение отходов',
    content: 'Наш подход к капсульной коллекции поощряет покупать меньше и покупать лучше. Мы создаем вневременные вещи, которые служат дольше и могут быть переданы братьям, сестрам или друзьям.'
  }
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

.impact-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  margin-bottom: 80px;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
}

.stat-card {
  background: var(--color-white);
  padding: 40px 20px;
  border-radius: var(--border-radius);
  text-align: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.stat-card__number {
  font-family: var(--font-family-accent);
  font-size: 48px;
  color: var(--color-orange);
  margin-bottom: 10px;
}

.stat-card__label {
  font-size: 16px;
  color: var(--color-green);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.impact-content {
  max-width: 800px;
  margin: 0 auto;
}

.impact-section {
  background: var(--color-white);
  padding: 40px;
  border-radius: var(--border-radius);
  margin-bottom: 30px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.impact-section h2 {
  font-size: 28px;
  color: var(--color-green);
  margin: 0 0 20px 0;
}

.impact-section p {
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-green);
  margin: 0;
}
</style>
