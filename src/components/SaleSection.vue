<template>
  <section class="sale">
    <div class="sale__body">

      <div class="sale__column sale__column--left">
        <img class="sale__image--fon" src="@/assets/images/5frame/blue_fon.png" alt="Голубой фон">
        <div class="sale__content">
          <h2 class="sale__content-title">25% скидка</h2>
          <p class="sale__content-text">Избавьте себя от головной боли бесконечного<br>
          шопинга с нашей Капсульной коллекцией. Купите все 14<br>
          вещей, сэкономьте 25% и наслаждайтесь бесконечными<br>
          вариантами образов, одевая своих малышей в кратчайшие сроки!</p>

          <div class="sale__actions">
            <router-link to="/shop" class="sale__button-text">
              ПОКУПАТЬ
            </router-link>
            <router-link to="/shop" class="sale__button-arrow">
              <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M9.8091 7.31276C8.90534 8.48215 8.40035 9.8373 8.20745 10.7469L9.3444 11C9.50608 10.2376 9.94517 9.05694 10.7212 8.05277C11.4906 7.0573 12.5597 6.27096 14 6.1736V4.98283C12.9893 4.98283 10.341 4.08993 9.3402 0L8.21165 0.28989C8.78002 2.61258 9.8412 4.08947 10.9536 4.98283H0V6.17489H10.915C10.492 6.51515 10.1244 6.90477 9.8091 7.31276Z" fill="white"/>
              </svg>
            </router-link>
          </div>
        </div>
        <img class="sale__image--clothes" src="@/assets/images/5frame/clothes.png" alt="Фотография одежды">
      </div>

      <div class="sale__column sale__column--right">
        <img class="sale__image--two-girls" src="@/assets/images/5frame/two_girls.png" alt="Две девочки">
        <p class="sale__content-post-title">Вся коллекция имеет гендерно-нейтральный стиль<br>
        и каждая вещь идеально сочетается со следующей.</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
.sale {
  width: 100%;
  height: 100vh;
  min-height: 600px;
}

.sale__body {
  display: flex;
  background-color: var(--color-fon);
}

.sale__column {
  position: relative;
  padding: 0;
}

.sale__column--left {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-bottom: 80px;
  min-height: 500px;
  margin: 0;
}

.sale__column--left::before {
  content: '';
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 38px;
  width: 105px;
  height: 76px;
  background-image: url('@/assets/images/5frame/candy.svg'); 
  background-repeat: no-repeat;
  z-index: 1;
}

.sale__image--fon {
  width: 100%;
  height: 100%;
  max-height: 560px; 
  object-fit: cover; 
  display: block; 
}

.sale__content {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  color: var(--color-white);
  font-family: var(--font-family-base);
}

.sale__content-title {
  font-family: var(--font-family-accent);
  font-weight: 400;
  font-size: 64px;
  line-height: 100%;
  margin-top: -577px;
  padding-bottom: 12px;
}

.sale__content-text {
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 30px;
}

.sale__actions {
  display: flex;
  gap: 1px;
  align-items: center;
  max-height: 50px;
}

.sale__button-text {
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-orange); 
  color: var(--color-white);
  padding: 18px 48px;
  border-radius: var(--border-radius);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  height: var(--button-heigh); 
  text-decoration: none;
}

.sale__button-text:hover {
  background-color: #b87932; 
  transition-duration: 0.2s;
}

.sale__button-arrow { 
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-orange); 
  border-radius: 50%; 
  width: 50px; 
  height: 50px;
  text-decoration: none;
}

.sale__button-arrow:hover {
  background-color: #b87932;
  transition-duration: 0.2s;
}

.sale__image--clothes {
  z-index: 10;
  position: absolute; 
  top: 450px;
  left: 50%; 
  transform: translateX(-50%); 
  max-width: 280px; 
  height: 256px;
}

.sale__column--right {
  width: 720px;
  height: 520;
  display: flex;
  flex-direction: column;
  background-color: var(--color-fon);
}

.sale__image--two-girls {
  width: 50vw;
  height: 100%;
  max-height: 560px; 
  object-fit: cover; 
  display: block; 
}

.sale__content-post-title {
  font-size: 18px;
  text-transform: uppercase;
  line-height: 1.6;
  font-weight: 400;
  color: var(--color-green);
  margin: 25px 0 0 65px ;
}

.sale__column--right::before {
  content: '';
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 576px;
  left: 39px;
  width: 37px;
  height: 74px;
  background-image: url('@/assets/images/5frame/star.svg'); 
  background-repeat: no-repeat;
  z-index: 1;
}
</style>
