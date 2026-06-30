<template>
  <div class="auth-page">
    <div class="auth-container">
      <h1>Регистрация</h1>
      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label for="name">Имя</label>
          <input
            id="name"
            v-model="name"
            type="text"
            required
            placeholder="Введите имя"
          />
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            placeholder="Введите email"
          />
        </div>
        <div class="form-group">
          <label for="password">Пароль</label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            placeholder="Введите пароль"
          />
        </div>
        <button type="submit" class="auth-button">Зарегистрироваться</button>
      </form>
      <p class="auth-link">
        Уже есть аккаунт? <router-link to="/login">Войти</router-link>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const password = ref('')

function handleRegister() {
  if (authStore.register(email.value, password.value, name.value)) {
    router.push('/')
  } else {
    alert('Ошибка регистрации')
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-fon);
}

.auth-container {
  background: white;
  padding: 40px;
  border-radius: var(--border-radius);
  max-width: 400px;
  width: 100%;
}

h1 {
  color: var(--color-green);
  margin-bottom: 30px;
  text-align: center;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  color: var(--color-green);
  font-weight: 500;
}

input {
  padding: 12px;
  border: 1px solid var(--color-gray);
  border-radius: 8px;
  font-size: 16px;
}

.auth-button {
  background-color: var(--color-orange);
  color: white;
  padding: 14px;
  border: none;
  border-radius: var(--border-radius);
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.auth-button:hover {
  background-color: #b87932;
}

.auth-link {
  text-align: center;
  margin-top: 20px;
  color: var(--color-green);
}

.auth-link a {
  color: var(--color-orange);
  text-decoration: underline;
}
</style>
