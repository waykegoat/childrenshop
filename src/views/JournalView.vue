<template>
  <div class="page">
    <AppHeader />
    <main class="main">
      <section class="page-section">
        <div class="container">
          <h1 class="page-title">Блог</h1>
          <p class="page-subtitle">Истории, советы и вдохновение</p>
          
          <div class="journal-grid">
            <article v-for="post in journalPosts" :key="post.id" class="journal-card">
              <div class="journal-card__image">
                <img :src="post.image" :alt="post.title">
              </div>
              <div class="journal-card__content">
                <div class="journal-card__meta">
                  <span class="journal-card__date">{{ post.date }}</span>
                  <span class="journal-card__category">{{ post.category }}</span>
                </div>
                <h3>{{ post.title }}</h3>
                <p class="journal-card__excerpt">{{ post.excerpt }}</p>
                <router-link to="/" class="journal-card__link">Читать далее →</router-link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'

interface JournalPost {
  id: string
  title: string
  excerpt: string
  date: string
  category: string
  image: string
}

const journalPosts: JournalPost[] = [
  {
    id: '1',
    title: 'Устойчивая мода для детей',
    excerpt: 'Узнайте, почему выбор органической и устойчивой одежды важен для ваших малышей и планеты.',
    date: '15 июня 2024',
    category: 'Устойчивость',
    image: '@/assets/images/7frame/1.png'
  },
  {
    id: '2',
    title: 'Создание капсульного гардероба',
    excerpt: 'Узнайте, как создать универсальный гардероб для вашего ребенка с меньшим количеством вещей, которые идеально сочетаются.',
    date: '10 июня 2024',
    category: 'Советы по стилю',
    image: '@/assets/images/7frame/2.png'
  },
  {
    id: '3',
    title: 'Руководство по летним essentials',
    excerpt: 'Наши лучшие рекомендации для поддержания прохлады и комфорта ваших детей в теплые месяцы.',
    date: '5 июня 2024',
    category: 'Сезонное',
    image: '@/assets/images/7frame/3.png'
  },
  {
    id: '4',
    title: 'Уход за органическим хлопком',
    excerpt: 'Советы и рекомендации по поддержанию свежести и долговечности ваших вещей TreeHouse.',
    date: '28 мая 2024',
    category: 'Руководство по уходу',
    image: '@/assets/images/7frame/4.png'
  },
  {
    id: '5',
    title: 'Познакомьтесь с нашими мастерами',
    excerpt: 'Загляните за кулисы к квалифицированным ремесленникам, которые воплощают наши дизайны в жизнь.',
    date: '20 мая 2024',
    category: 'За кулисами',
    image: '@/assets/images/7frame/5.png'
  },
  {
    id: '6',
    title: 'Гендерно-нейтральная мода',
    excerpt: 'Почему мы верим в одежду, которая выходит за рамки традиционных гендерных границ.',
    date: '15 мая 2024',
    category: 'Философия',
    image: '@/assets/images/7frame/1.png'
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

.journal-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.journal-card {
  background: var(--color-white);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.journal-card:hover {
  transform: translateY(-5px);
}

.journal-card__image {
  width: 100%;
  height: 250px;
  overflow: hidden;
}

.journal-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.journal-card__content {
  padding: 30px;
}

.journal-card__meta {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
  font-size: 14px;
}

.journal-card__date {
  color: var(--color-gray);
}

.journal-card__category {
  color: var(--color-orange);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.journal-card__content h3 {
  font-size: 22px;
  color: var(--color-green);
  margin: 0 0 15px 0;
  line-height: 1.3;
}

.journal-card__excerpt {
  font-size: 15px;
  color: var(--color-green);
  line-height: 1.6;
  margin: 0 0 20px 0;
}

.journal-card__link {
  color: var(--color-orange);
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
}

.journal-card__link:hover {
  text-decoration: underline;
}
</style>
