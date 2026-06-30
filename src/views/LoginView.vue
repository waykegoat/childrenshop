<template>
  <div class="auth-page">
    <div class="auth-container">
      <h1>Вход</h1>
      <form @submit.prevent="handleLogin" class="auth-form">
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
        <button type="submit" class="auth-button">Войти</button>
      </form>
      <p class="auth-link">
        Нет аккаунта? <router-link to="/register">Зарегистрироваться</router-link>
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

const email = ref('')
const password = ref('')

function handleLogin() {
  if (authStore.login(email.value, password.value)) {
    router.push('/')
  } else {
    alert('Неверный email или пароль')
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
