<template>
  <section class="our-care-section">
    <div class="our-care-section__wrapper container">
      <div class="our-care-section__left-page">
        <p class="our-care-section__pre-headline">Наша забота</p>
        <h2 class="our-care-section__title">Мы ставим на первое место<br>
        ваше спокойствие.</h2>

        <div v-for="(item, index) in leftItems" :key="index" class="our-care-section__info-item">
          <span class="our-care-section__item-number">{{ item.number }}</span>
          <div class="our-care-section__item-text-content">
            <h3>{{ item.title }}</h3>
            <p class="our-care-section-right">{{ item.description }}</p>
          </div>
        </div>

        <div class="our-care-section__image-wrapper our-care-section__image-wrapper--bottom-left">
          <img src="@/assets/images/3frame/hands.png" alt="Росток в руках" class="our-care-section__main-image">
        </div>
      </div>
      
      <div class="our-care-section__right-page">
        <div class="our-care-section__image-wrapper our-care-section__image-wrapper--top-right">
          <img src="@/assets/images/3frame/child.png" alt="Дети" class="our-care-section__main-image">
        </div>

        <div class="our-care-section_right">
          <div v-for="(item, index) in rightItems" :key="index" class="our-care-section__info-item">
            <span class="our-care-section__item-number">{{ item.number }}</span>
            <div class="our-care-section__item-text-content">
              <h3>{{ item.title }}</h3>
              <p class="our-care-section-left">{{ item.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface CareItem {
  number: string
  title: string
  description: string
}

const leftItems: CareItem[] = [
  {
    number: '1',
    title: 'ЭКОНОМИМ ВАШЕ ВРЕМЯ',
    description: 'Каждая вещь из нашей коллекции идеально сочетается со следующей. Инвестируйте в несколько вещей или во всю линейку для гардероба на сезон, созданного, чтобы служить долго и быть любимым другими, когда ваш малыш вырастет.'
  },
  {
    number: '2',
    title: 'ЭТИЧНОЕ ПРОИЗВОДСТВО',
    description: 'Наши обязательства по этичному производству — это не просто слова. Мы ставим благополучие рабочих и окружающую среду на первое место в наших решениях. Всегда.'
  }
]

const rightItems: CareItem[] = [
  {
    number: '3',
    title: 'ВЫСШЕЕ КАЧЕСТВО',
    description: 'Мы используем только устойчивые ткани высшего качества, включая органический хлопок со сертификатом GOTS и лён со стандартом OEKO-TEX® STANDARD 100, чтобы обеспечить заботу о нежной коже вашего ребенка.'
  },
  {
    number: '4',
    title: 'БРЕНД, ПРИНАДЛЕЖАЩИЙ ЖЕНЩИНЕ',
    description: 'Выбирая нас, вы поддерживаете этичный и устойчивый малый бизнес, принадлежащий женщине. Мы не просто говорим, мы действуем.'
  }
]
</script>

<style scoped>
.our-care-section__wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 1400px; 
  width: 100%;
  background: var(--color-fon); 
}

.our-care-section__left-page,
.our-care-section__right-page {
  padding: 60px 30px;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.our-care-section__left-page {
  grid-template-rows: auto auto auto auto 1fr auto;
}

.our-care-section__right-page {
  grid-template-rows: auto auto auto 1fr;
}

.our-care-section__pre-headline {
  font-size: 20px;
  text-transform: uppercase;
  color: var(--color-green); 
  letter-spacing: 0.1em;
  margin-bottom: 5px;
}

.our-care-section__title {
  font-family: var(--font-family-accent);
  font-size: 48px;
  line-height: 1.2;
  font-weight: 500;
  color: var(--color-green);
  margin: 0 0 30px 0;
}

.our-care-section__info-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 20px;
  position: relative;
}

.our-care-section__info-item:last-of-type {
  margin-bottom: 0;
}

.our-care-section__item-number {
  font-family: var(--font-family-base);
  font-size: 3em;
  font-weight: 400;
  font-style: italic;
  color: var(--color-green);
  margin-right: 15px;
  line-height: 1;
  position: relative;
  top: -5px;
}

.our-care-section__item-text-content h3 {
  font-size: 20px;
  text-transform: uppercase;
  margin: 0 0 5px 0;
  letter-spacing: 0.05em;
  font-weight: 500;
  color: var(--color-green);
}

.our-care-section_right {
  margin-left: 110px;
}

.our-care-section-right {
  font-weight: 400;
  font-size: 18px;
  line-height: 140%;
  color: var(--color-green);
}

.our-care-section-left {
  font-weight: 400;
  font-size: 18px;
  line-height: 140%;
  color: var(--color-green);
}

.our-care-section__image-wrapper {
  position: relative;
  width: 100%;
  height: 80%;
  overflow: hidden;
}

.our-care-section__image-wrapper--top-right {
  width: 597px;
  height: 485px;
}

.our-care-section__image-wrapper--bottom-left {
  width: 214px;
  height: 248px; 
  bottom: -60px;
  margin-left: 300px; 
}

.our-care-section__image-wrapper--top-right .our-care-section__main-image {
  min-height: 300px;
}

.our-care-section__left-page {
  position: relative; 
}

.our-care-section__left-page::before {
  content: ''; 
  position: absolute; 
  background-image: url('@/assets/images/3frame/girl.svg');
  background-size: contain;   
  background-repeat: no-repeat; 
  background-position: center; 
  width: 207px; 
  height: 224px; 
  z-index: 0; 
  bottom: 5px; 
  left: 170px;
}
</style>
