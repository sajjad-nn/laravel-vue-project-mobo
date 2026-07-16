
// src/services/api.js
import axios from 'axios';

const api = axios.create({
    // 🟢 اصلاح شد: آدرس دقیقاً هماهنگ با APP_URL در فایل .env به همراه پورت 8000
   baseURL: 'http://127.0.0.1:8000',

    // بسیار حیاتی: اجازه دادن به مرورگر برای ذخیره و ارسال کوکی‌های جلسه (Session Cookies)
    withCredentials: true,

    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
});

export default api;
