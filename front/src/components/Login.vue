<script setup>
import { ref } from 'vue';
import api from '@/services/api';

const email = ref('');
const password = ref('');
const statusMessage = ref('');

// تابع کمکی برای خواندن توکن از کوکی‌های مرورگر
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return decodeURIComponent(parts.pop().split(';').shift());
};

const handleLogin = async () => {
  try {
    statusMessage.value = "در حال ارتباط با سرور...";

    // ۱. دریافت کوکی امنیت (CSRF Token) از لاراول
    await api.get('/sanctum/csrf-cookie');

    // 🟢 ترفند طلایی لاراول ۱۲: استخراج توکن و تزریق مستقیم به هدر اکسیوس
    const xsrfToken = getCookie('XSRF-TOKEN');

    // ۲. ارسال اطلاعات ورود به لاراول همراه با هدر امنیتی
    await api.post('/login', {
      email: email.value,
      password: password.value,
    }, {
      headers: {
        'X-XSRF-TOKEN': xsrfToken // لاراول ۱۲ عاشق این هدر است!
      }
    });

    statusMessage.value = "ورود با موفقیت انجام شد! شما متصل شدید.";

  } catch (error) {
    // نمایش خطای دقیق دریافتی از لاراول
    if (error.response && error.response.status === 422) {
      statusMessage.value = error.response.data.message || "اطلاعات ورود اشتباه است.";
    } else if (error.response && error.response.status === 419) {
      statusMessage.value = "خطای امنیتی ۴۱۹ (عدم تطابق توکن). لطفا صفحه را مجدداً رفرش کنید.";
    } else {
      statusMessage.value = error.response?.data?.message || "خطایی در اتصال به وجود آمد.";
    }
  }
};
</script>

<template>
  <div class="login-container">
    <h2>ورود به حساب کاربری</h2>
    <form @submit.prevent="handleLogin">
      <div>
        <label>ایمیل:</label>
        <input v-model="email" type="email" required />
      </div>
      <div>
        <label>رمز عبور:</label>
        <input v-model="password" type="password" required />
      </div>
      <button type="submit">ورود</button>
    </form>

    <p v-if="statusMessage">{{ statusMessage }}</p>
  </div>
</template>

<style scoped>
.login-container { max-width: 400px; margin: 50px auto; padding: 20px; border: 1px solid #ccc; border-radius: 8px; }
.login-container div { margin-bottom: 15px; }
input { width: 100%; padding: 8px; margin-top: 5px; }
button { width: 100%; padding: 10px; background-color: #42b883; color: white; border: none; cursor: pointer; }
</style>
