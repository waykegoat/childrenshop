<template>
  <div class="page">
    <AppHeader />
    <main class="main">
      <section class="page-section">
        <div class="container">
          <h1 class="page-title">Наша команда</h1>
          <p class="page-subtitle">Познакомьтесь с людьми, стоящими за TreeHouse</p>
          
          <div class="team-grid">
            <div v-for="member in teamMembers" :key="member.id" class="team-card">
              <div class="team-card__image">
                <img :src="member.image" :alt="member.name">
              </div>
              <div class="team-card__content">
                <h3>{{ member.name }}</h3>
                <p class="team-card__role">{{ member.role }}</p>
                <p class="team-card__bio">{{ member.bio }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'

interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Основатель и CEO',
    bio: 'Страсть к устойчивой моде и созданию лучшего мира для детей.',
    image: '@/assets/images/7frame/1.png'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Креативный директор',
    bio: 'Привнося художественное видение в каждую коллекцию с фокусом на вневременной дизайн.',
    image: '@/assets/images/7frame/2.png'
  },
  {
    id: '3',
    name: 'Emma Williams',
    role: 'Руководитель по устойчивости',
    bio: 'Обеспечиваем соответствие всех материалов и процессов нашим высоким этическим стандартам.',
    image: '@/assets/images/7frame/3.png'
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

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.team-card {
  background: var(--color-white);
  border-radius: var(--border-radius);
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.team-card__image {
  width: 100%;
  height: 300px;
  overflow: hidden;
}

.team-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.team-card__content {
  padding: 30px;
}

.team-card__content h3 {
  font-size: 24px;
  color: var(--color-green);
  margin: 0 0 5px 0;
}

.team-card__role {
  font-size: 16px;
  color: var(--color-orange);
  margin: 0 0 15px 0;
  font-weight: 500;
}

.team-card__bio {
  font-size: 14px;
  color: var(--color-green);
  line-height: 1.6;
  margin: 0;
}
</style>
