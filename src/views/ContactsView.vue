<template>
  <div class="page">
    <AppHeader />
    <main class="main">
      <section class="page-section">
        <div class="container">
          <h1 class="page-title">Контакты</h1>
          <p class="page-subtitle">Мы будем рады услышать от вас</p>
          
          <div class="contact-wrapper">
            <div class="contact-info">
              <h2>Свяжитесь с нами</h2>
              
              <div class="contact-item">
                <div class="contact-item__icon">📍</div>
                <div class="contact-item__content">
                  <h3>Адрес</h3>
                  <p>Молодёжная ул., 13<br>Камешково</p>
                </div>
              </div>

              <div class="contact-item">
                <div class="contact-item__icon">📧</div>
                <div class="contact-item__content">
                  <h3>Email</h3>
                  <p>hello@treehouse.com</p>
                </div>
              </div>

              <div class="contact-item">
                <div class="contact-item__icon">📞</div>
                <div class="contact-item__content">
                  <h3>Телефон</h3>
                  <p>+7 (555) 123-4567</p>
                </div>
              </div>

              <div class="contact-item">
                <div class="contact-item__icon">⏰</div>
                <div class="contact-item__content">
                  <h3>Часы работы</h3>
                  <p>Понедельник - Пятница: 9:00 - 18:00<br>Суббота: 10:00 - 16:00<br>Воскресенье: Закрыто</p>
                </div>
              </div>
            </div>

            <form class="contact-form" @submit.prevent="handleSubmit">
              <h2>Отправьте нам сообщение</h2>
              
              <div class="form-group">
                <label for="name">Имя</label>
                <input id="name" v-model="formData.name" type="text" required>
              </div>

              <div class="form-group">
                <label for="email">Email</label>
                <input id="email" v-model="formData.email" type="email" required>
              </div>

              <div class="form-group">
                <label for="subject">Тема</label>
                <input id="subject" v-model="formData.subject" type="text" required>
              </div>

              <div class="form-group">
                <label for="message">Сообщение</label>
                <textarea id="message" v-model="formData.message" rows="5" required></textarea>
              </div>

              <button type="submit" class="submit-button">Отправить сообщение</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import AppHeader from '@/components/AppHeader.vue'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

const formData = reactive<FormData>({
  name: '',
  email: '',
  subject: '',
  message: ''
})

function handleSubmit() {
  console.log('Form submitted:', formData)
 formData.name = ''
  formData.email = ''
  formData.subject = ''
  formData.message = ''
  alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.')
}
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

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  max-width: 1200px;
  margin: 0 auto;
}

.contact-info h2,
.contact-form h2 {
  font-size: 28px;
  color: var(--color-green);
  margin-bottom: 30px;
}

.contact-item {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}

.contact-item__icon {
  font-size: 32px;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-fon);
  border-radius: 50%;
}

.contact-item__content h3 {
  font-size: 18px;
  color: var(--color-green);
  margin: 0 0 5px 0;
}

.contact-item__content p {
  font-size: 15px;
  color: var(--color-green);
  line-height: 1.5;
  margin: 0;
}

.contact-form {
  background: var(--color-white);
  padding: 40px;
  border-radius: var(--border-radius);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  color: var(--color-green);
  margin-bottom: 8px;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid var(--color-beige);
  border-radius: 8px;
  font-size: 15px;
  font-family: inherit;
  background: var(--color-fon);
  color: var(--color-green);
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--color-green);
}

.submit-button {
  background: var(--color-orange);
  color: var(--color-white);
  border: none;
  padding: 15px 40px;
  border-radius: var(--border-radius);
  font-size: 16px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: background 0.2s;
}

.submit-button:hover {
  background: #b87932;
}

@media (max-width: 768px) {
  .contact-wrapper {
    grid-template-columns: 1fr;
  }
}
</style>
