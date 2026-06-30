<template>
  <section class="offers">
    <div class="offers__body">
      <p class="offers__subtitle">ДАВАЙТЕ СДЕЛАЕМ ПОКУПКИ</p>
      <h2 class="offers__title">Что вы ищете?</h2>
      <div class="offers__content">
        <div class="offers__image">
          <img src="@/assets/images/4frame/top.png" alt="Футболка">
        </div>
        <ul class="offers__list">
          <li v-for="(item, index) in categories" :key="item.slug" class="offers__litems">
            <router-link
              :to="{ name: 'Shop', query: { category: item.slug } }"
              class="offers__link"
              :class="{ active: index === 0 }"
            >{{ item.title }}</router-link>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const categories = [
  { slug: 'tshirts', title: 'футболки' },
  { slug: 'pants', title: 'брюки' },
  { slug: 'jumpsuits', title: 'комбинезоны' },
  { slug: 'hats', title: 'шапки' },
  { slug: 'all', title: 'вся коллекция' }
]
</script>

<style scoped>
.offers {
  padding-bottom: 80px;
}

.offers__body {
  width: 100%;
  max-width: 1440px; 
  margin: 80px auto 0 auto; 
  min-height: 600px;
  padding: 30px 20px; 
  color: var(--color-green); 
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center; 
}

.offers__subtitle {
  font-weight: 400;
  font-size: 18px;
  line-height: 100%;
  font-family: var(--font-family-base);
  margin-bottom: 8px; 
  letter-spacing: 0.1em; 
}

.offers__title {
  padding: 0 10px;
  margin-bottom: 30px;
  font-weight: 400;
  font-size: 48px;
  line-height: 110%;
  font-family: var(--font-family-accent);
  text-align: center;
}

.offers__content {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.offers__image {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%; 
  height: auto;
  max-height: 540px; 
  margin-top: 0;
  margin-bottom: 30px; 
  position: relative;
}

.offers__image::after {
  content: ''; 
  position: absolute;
  top: -30px; 
  right: 110px; 
  width: 200px; 
  height: 165px; 
  background-image: url('@/assets/images/4frame/leaf 2.svg');
  background-size: contain; 
  background-repeat: no-repeat; 
  transform: rotate(2deg); 
  z-index: 10;
}

.offers__image img {
  max-width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center; 
}

.offers__list {
  display: flex;
  justify-content: center; 
  align-items: center;
  flex-direction: row;
  list-style: none;
  padding: 0; 
  margin: 0; 
  color: var(--color-green);
  width: 100%;
  flex-wrap: nowrap;
  gap: 0 25px; 
}

.offers__link {
  color: var(--color-green);
  text-transform: uppercase;
  text-decoration: none;
  font-size: 20px;
  font-weight: 400;
  padding: 8px 18px;
  position: relative; 
  display: inline-block;
  transition: all 0.2s ease-in-out;
}

.offers__link::before {
  content: '';
  position: absolute;
  width: 150px; 
  height: 50px;
  background-image: url('@/assets/images/4frame/orange.svg');
  background-size: contain;
  background-repeat: no-repeat;
  bottom: 2px; 
  left: 50%; 
  transform: translateX(-50%) translateY(5px); 
  color: #C58A46;
  opacity: 0;
  transition: all 0.2s ease-in-out;
}

.offers__link.active {
  color: #C58A46;
}

.offers__link.active::before {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

.offers__list:hover .offers__link {
  color: var(--color-green);
}

.offers__list:hover .offers__link::before {
  opacity: 0;
  transform: translateX(-50%) translateY(5px);
}

.offers__list .offers__link:hover {
  color: #C58A46;
}

.offers__list .offers__link:hover::before {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
</style>
