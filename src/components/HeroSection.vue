<template>
  <section class="hero">
    <div class="hero__body">
      <p class="hero__subtitle">TREEHOUSE:</p>
      <h1 class="hero__title">Маленькая одежда.<br /> <span class="hero__title-span">Большое влияние.</span></h1>
      <p>Детская одежда высокого качества, созданная с 
        заботой из устойчивых материалов, которые бережны 
        к планете. Эти вневременные стили станут 
        идеальными спутниками для вашего маленького исследователя,
        куда бы ни привело его воображение.
      </p>
    
      <div class="hero__actions"> 
        <router-link to="/shop" class="hero__button-text">
          ПОКУПАТЬ
        </router-link>
        <router-link to="/shop" class="hero__button-arrow">
          <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M9.8091 7.31276C8.90534 8.48215 8.40035 9.8373 8.20745 10.7469L9.3444 11C9.50608 10.2376 9.94517 9.05694 10.7212 8.05277C11.4906 7.0573 12.5597 6.27096 14 6.1736V4.98283C12.9893 4.98283 10.341 4.08993 9.3402 0L8.21165 0.28989C8.78002 2.61258 9.8412 4.08947 10.9536 4.98283H0V6.17489H10.915C10.492 6.51515 10.1244 6.90477 9.8091 7.31276Z" fill="white"/>
          </svg>
        </router-link>
      </div>
    </div>

    <div class="hero__extra">
      <div class="hero__extra-inner container">
        <p class="hero__extra-quote">* Покупай хорошо, делай хорошо</p>
        
        <div class="hero__extra-scroll">
          <span>Прокрутить</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M5.35204 9.4078C4.28895 8.63314 3.057 8.2003 2.2301 8.03496L2 9.00948C2.69307 9.14807 3.76642 9.52443 4.6793 10.1896C5.58427 10.8491 6.29912 11.7655 6.38764 13L7.47015 13C7.47015 12.1337 8.28188 9.86372 12 9.00589L11.7365 8.03856C9.62493 8.52573 8.2823 9.43532 7.47015 10.3888L7.47015 1L6.38647 1L6.38647 10.3557C6.07714 9.99315 5.72294 9.67807 5.35204 9.4078Z" fill="white"/>
          </svg>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
.hero {
  width: 100%;
  height: 100vh;
  min-height: 600px;
  margin-top: -80px;
  display: flex;
  flex-direction: column;
  justify-content: end;
  background-image: url('@/assets/images/Fon.png');
  background-size: cover;
  background-position: center center;
  background-repeat: no-repeat;
  color: var(--color-white);
  position: relative;
  box-sizing: border-box;
}

.hero .hero__body {
  max-width: 480px;
  z-index: 1;
  text-align: left;
  position: absolute;
  top: 32%;
  left: 51%;
}

.hero .hero__subtitle {
  font-family: var(--font-family-base);
  font-size: 1em;
  text-transform: uppercase;
  margin-bottom: 10px;
  letter-spacing: 0.1em;
  margin-bottom: 16px;
  color: var(--color-white);
}

.hero__title {
  font-family: var(--font-family-accent);
  font-size: 64px;
  line-height: 1.0;
  margin-bottom: 20px;
  margin-top: 0;
  color: var(--color-white);
}

.hero__title-span {
  position: relative;
  top: 0;
  left: -106px;
}

.hero p {
  font-family: var(--font-family-base);
  font-size: 16px;
  margin-bottom: 48px;
  color: var(--color-white);
}

.hero__actions {
  display: flex;
  gap: 1px;
  align-items: center;
  max-height: 50px;
}

.hero__button-text {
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

.hero__button-text:hover {
  background-color: #b87932; 
  transition-duration: 0.2s;
}

.hero__button-arrow { 
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-orange); 
  border-radius: 50%; 
  width: 50px; 
  height: 50px;
  text-decoration: none;
}

.hero__button-arrow:hover {
  background-color: #b87932;
  transition-duration: 0.2s;
}

.hero__extra-inner {
  display: flex;
  justify-content: space-between;
}

.hero__extra-quote {
  color: var(--color-white);
}

.hero__extra-scroll {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-white);
}
</style>
