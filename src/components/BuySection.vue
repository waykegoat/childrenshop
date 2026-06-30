<template>
  <section class="buy">
    <div class="buy__content">
      <h2 class="buy__title">Покупай меньше, покупай лучше</h2>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
.buy {
  width: 100%;
  height: 100vh;
  min-height: 600px;
  display: flex;
  justify-content: flex-end; 
  align-items: center;
  position: relative;
}

.buy__title {
  font-family: var(--font-family-accent);
  color: var(--color-green);
  position: relative;
  font-size: 6.5rem;
  line-height: 1;
  letter-spacing: -0.05em;
  text-transform: uppercase;
  margin: 0;
  padding: 0;
  flex-wrap: nowrap;
}

.buy__title::before {
  content: '';
  position: absolute;
  display: flex;
  background-image: url('@/assets/images/6frame/boy.svg');
  background-repeat: no-repeat;
  top: -137px;
  left: 320px;
  width: 152px;
  height: 149px;
  z-index: 10;
}

@media (max-width: 768px) {
  .buy__title {
    font-size: 3.5rem; 
    text-align: center; 
    justify-content: center; 
  }

  .buy__title::before {
    top: -90px;
    left: 50%; 
    transform: translateX(-50%); 
    width: 100px;
    height: 98px;
  }

  .buy {
    justify-content: center; 
  }
}
</style>
