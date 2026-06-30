<template>
  <div class="home-page">
    <AppHeader />
    <main class="main">
      <HeroSection />
      <AboutSection />
      <CareSection />
      <OffersSection />
      <SaleSection />
      <BuySection />
      <ShopTheLookSection />
    </main>
  </div>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import CareSection from '@/components/CareSection.vue'
import OffersSection from '@/components/OffersSection.vue'
import SaleSection from '@/components/SaleSection.vue'
import BuySection from '@/components/BuySection.vue'
import ShopTheLookSection from '@/components/ShopTheLookSection.vue'
</script>

<style scoped>
.home-page {
  min-height: 100vh;
}

.main {
  display: flex;
  flex-direction: column;
}
</style>
