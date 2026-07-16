<script setup>
import { ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

const emit = defineEmits(['visibilityChange'])
const target = ref(null)

// زیر نظر گرفتن اسکرول
useIntersectionObserver(
  target,
  ([{ isIntersecting }]) => {
    emit('visibilityChange', !isIntersecting)
  },
  { threshold: 0.1 }
)
</script>

<template>
  <div ref="target" class="relative z-10 w-full min-h-screen space-y-20 py-20 px-4">

    <section class="max-w-6xl mx-auto p-10 rounded-2xl bg-white/80 backdrop-blur-md shadow-xl text-center">
      <h2 class="text-3xl font-bold text-gray-800">🔥 بخش فروش ویژه محصولات</h2>
      <p class="mt-4 text-gray-600">اینجا محل قرارگیری کامپوننت SpecialOffers است.</p>
    </section>

    <section class="max-w-6xl mx-auto p-10 rounded-2xl bg-white/80 backdrop-blur-md shadow-xl text-center">
      <h2 class="text-3xl font-bold text-gray-800">🛍️ لیست و شبکه محصولات</h2>
      <p class="mt-4 text-gray-600">اینجا محل قرارگیری کامپوننت ProductsGrid است.</p>
    </section>

    <section class="max-w-6xl mx-auto p-10 rounded-2xl bg-white/80 backdrop-blur-md shadow-xl text-center">
      <h2 class="text-3xl font-bold text-gray-800">👥 درباره فروشگاه ما</h2>
      <p class="mt-4 text-gray-600">اینجا محل قرارگیری کامپوننت AboutUs است.</p>
    </section>

    <footer class="max-w-6xl mx-auto p-6 rounded-t-2xl bg-gray-900 text-white text-center">
      <p>© ۲۰۲۶ فروشگاه موبو. تمامی حقوق محفوظ است.</p>
    </footer>

  </div>
</template>
