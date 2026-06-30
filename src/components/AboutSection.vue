<template>
  <section class="about-treehouse-section">
    <div class="about-treehouse-section__wrapper container">
      <div class="about-treehouse-section__content">
        <p class="about-treehouse-section__pre-headline">ДОБРО ПОЖАЛОВАТЬ</p>
        <h2 class="about-treehouse-section__headline">Привет, познакомься<br>с TreeHouse.</h2>
        <p class="about-treehouse-section__description">
          Осознанно созданная гендерно-нейтральная<br> 
          детская одежда, ориентированная на вашего<br>
          малыша и созданная с большой заботой о нашей <br>
          планете и людях на ней.
        </p>

        <div class="treehouse__actions">
          <a href="/" class="treehouse__button--text">
             ПОДРОБНЕЕ
          </a>

          <a href="/" class="treehouse__button--circle-arrow"> 
            <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M9.8091 7.31276C8.90534 8.48215 8.40035 9.8373 8.20745 10.7469L9.3444 11C9.50608 10.2376 9.94517 9.05694 10.7212 8.05277C11.4906 7.0573 12.5597 6.27096 14 6.1736V4.98283C12.9893 4.98283 10.341 4.08993 9.3402 0L8.21165 0.28989C8.78002 2.61258 9.8412 4.08947 10.9536 4.98283H0V6.17489H10.915C10.492 6.51515 10.1244 6.90477 9.8091 7.31276Z" fill="white"/>
            </svg>
          </a>
        </div>
        
      </div>
        <div class="about-treehouse-section__images">
           <img src="@/assets/images/Папоротник.png" alt="Рука держит папоротник" class="about-treehouse-section__image about-treehouse-section__image--main">
           <img src="@/assets/images/ребенок.png" alt="Веселый ребенок" class="about-treehouse-section__image about-treehouse-section__image--secondary">
           <img src="@/assets/images/leaf 1.svg" alt="Лист папоротника" class="about-treehouse-section__decorative-leaf about-treehouse-section__decorative-leaf--1">
           <img src="@/assets/images/TreeHouse.svg" alt="Текст: TreeHouse" class="about-treehouse-section__decorative-text about-treehouse-section__decorative-text--1">
        </div>  
        
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
.about-treehouse-section {
  padding: 100px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 140px;
}

.about-treehouse-section__wrapper {
  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 80px;
}

.about-treehouse-section__content {
  flex: 1;
  max-width: 480px;
  margin-left: 60px;
  text-align: left;
  position: relative;
}

.about-treehouse-section__content::before {
  content: ''; 
  position: absolute; 
  bottom: -315px;  
  right: -110px;
  width: 100px;
  height: 100px; 
  background: url('@/assets/images/Stick.svg') no-repeat center / contain; 
  z-index: 1;
  transform: rotate(1deg); 
}

.about-treehouse-section__pre-headline {
  font-size: 20px;
  color: var(--color-green);
  margin-bottom: 15px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.about-treehouse-section__headline {
  font-family: var(--font-family-accent);
  font-size: 48px;
  line-height: 1.2;
  color: var(--color-green);
  margin-bottom: 25px;
}

.about-treehouse-section__description {
  font-size: 18px;
  line-height: 1.6;
  color: var(--color-green);
  margin-bottom: 30px;
}

.about-treehouse-section__images {
  flex: 1;
  position: relative;
  max-width: 550px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  min-width: 500px;
}

.about-treehouse-section__image {
  display: block;
  max-width: 100%;
  height: auto;
}

.about-treehouse-section__image--main {
  width: 80%;
  top: 0;
  right: 5%;
  position: absolute;
  z-index: 1;
}

.about-treehouse-section__image--secondary {
  width: 35%;
  height: auto;
  position: relative;
  top: 260px;
  right: 1%;
  z-index: 2;
}

.about-treehouse-section__decorative-leaf {
  position: relative;
  bottom: -62px;
  right: 56%;
  width: 250px;
  height: auto;
  z-index: 0;
  transform: rotate(0deg);
}

.about-treehouse-section__decorative-text {
  position: relative;
  bottom: -370px;
  right: 73%;
  width: 200px;
  height: auto;
  z-index: 10;
  transform: rotate(-5deg);
}

.treehouse__actions {
  display: flex;
  gap: 1px;
  align-items: center;
  max-height: 50px;
}

.treehouse__button--text {
  font-size: 14px;
  border: 2px solid #50735f;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-green);
  padding: 18px 48px;
  border-radius: var(--border-radius);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  height: var(--button-heigh);
  text-decoration: none;
}

.treehouse__button--text:hover {
  background-color:  #dfdcd3;
  transition-duration: 0.2s;
}

.treehouse__button--circle-arrow {
  border: 2px solid #50735f;
  border-radius: 50%; 
  width: 50px; 
  height: 50px;
  color: var(--color-green);
  display: inline-flex;
  justify-content: center;
  align-items: center;
  text-decoration: none;
}

.treehouse__button--circle-arrow:hover {
  background-color:  #dfdcd3;
  transition-duration: 0.2s;
}
</style>
