<script setup>
import { ref } from 'vue'

// دیتاهای فرضی برای محصولات فروش ویژه (می‌توانید بعداً این را از API لاراول بگیرید)
const offers = ref([
  {
    id: 1,
    name: 'آیفون ۱۵ پرو مکس (۱۲۸ گیگ)',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&auto=format&fit=crop&q=60',
    oldPrice: '۶۵,۰۰۰,۰۰۰',
    newPrice: '۵۹,۸۰۰,۰۰۰',
    discount: '۸٪',
  },
  {
    id: 2,
    name: 'سامسونگ گلکسی S24 اولترا',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&auto=format&fit=crop&q=60',
    oldPrice: '۶۲,۰۰۰,۰۰۰',
    newPrice: '۵۶,۵۰۰,۰۰۰',
    discount: '۹٪',
  },
  {
    id: 3,
    name: 'شیائومی ۱۴ اولترا (۵G)',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60',
    oldPrice: '۵۴,۰۰۰,۰۰۰',
    newPrice: '۴۹,۹۰۰,۰۰0',
    discount: '۷٪',
  },
])
</script>

<template>
  <section class="w-full py-16 bg-gradient-to-br from-blue-900 via-blue-950 to-slate-950 text-white rounded-3xl shadow-2xl overflow-hidden relative border border-blue-800/30">

    <div class="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
    <div class="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>

    <div class="max-w-6xl mx-auto px-6">

      <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-12 border-b border-blue-800/50 pb-6">
        <div class="flex items-center gap-3">
          <span class="flex h-3 w-3 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
          </span>
          <h2 class="text-2xl md:text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-l from-white to-blue-200">
            🔥 پیشنهادهای شگفت‌انگیز و فروش ویژه
          </h2>
        </div>
        <p class="text-blue-300 text-sm mt-2 md:mt-0 font-medium">
          فرصت محدود • قیمت‌های استثنایی امشب
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="product in offers"
          :key="product.id"
          class="group relative bg-slate-900/60 border border-blue-800/40 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10 backdrop-blur-sm"
        >
          <div class="absolute top-4 left-4 bg-red-500 text-white font-bold text-sm px-3 py-1 rounded-full z-10 shadow-lg shadow-red-500/25 animate-pulse">
            {{ product.discount }} تخفیف
          </div>

          <div class="w-full h-56 bg-slate-950 rounded-xl overflow-hidden mb-6 flex items-center justify-center border border-slate-800">
            <img
              :src="product.image"
              :alt="product.name"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
            />
          </div>

          <h3 class="text-lg font-bold text-gray-100 line-clamp-1 group-hover:text-blue-400 transition-colors">
            {{ product.name }}
          </h3>

          <div class="mt-4 flex items-center justify-between">
            <div class="flex flex-col">
              <span class="text-sm text-gray-400 line-through mb-1">{{ product.oldPrice }} تومان</span>
              <span class="text-xl font-black text-cyan-400">{{ product.newPrice }} <span class="text-xs font-normal text-white/70">تومان</span></span>
            </div>

            <button class="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300 group-hover:px-5 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
