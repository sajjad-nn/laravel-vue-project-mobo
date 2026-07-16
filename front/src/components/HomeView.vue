<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { mobiles } from '../data/mobiles.js'
import MobileSection from '../components/MobileSection.vue'
import SpecialOffers from './SpecialOffers.vue'
const currentGradient = ref(mobiles[0].gradient)
const activePhone = ref(mobiles[0]) // ذخیره کل اطلاعات گوشی فعال برای فرستادن به کامپوننت
const containerRef = ref(null)

function handleScroll() {
  if (!containerRef.value) return

  const rect = containerRef.value.getBoundingClientRect()
  const totalHeight = rect.height
  const scrolled = -rect.top // مقدار اسکرول شده در این بخش

  // اگر کاربر خارج از محدوده اسلایدر بود کاری نکن
  if (scrolled < 0 || scrolled > totalHeight) return

  // تقسیم ارتفاع کل بر اساس تعداد موبایل‌ها
  const sectionHeight = totalHeight / mobiles.length
  let currentIndex = Math.floor(scrolled / sectionHeight)

  // جهت جلوگیری از خطای Index Out of Bounds در انتهای اسکرول
  if (currentIndex >= mobiles.length) {
    currentIndex = mobiles.length - 1
  }

  if (currentIndex >= 0 && currentIndex < mobiles.length) {
    currentGradient.value = mobiles[currentIndex].gradient
    activePhone.value = mobiles[currentIndex] // آپدیت کردن دیتای گوشی فعال
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <div class="relative w-full">

    <div ref="containerRef" class="relative h-[300vh] w-full">

      <div
        class="sticky top-0 h-screen w-full overflow-hidden transition-all duration-700 ease-in-out"
        :style="{ background: currentGradient }"
      >

        <MobileSection
          :data="activePhone"
        />

      </div>
    </div>

    <div class="relative z-20 w-full min-h-screen bg-white text-gray-800 space-y-24 py-20 px-4">

      <SpecialOffers />

      <section class="max-w-6xl mx-auto p-10 rounded-2xl bg-gray-50 border border-gray-100 text-center">
        <h2 class="text-3xl font-bold text-gray-800">🛍️ لیست و شبکه محصولات</h2>
        <p class="mt-4 text-gray-600">اینجا محل قرارگیری کامپوننت ProductsGrid است.</p>
      </section>

      <footer class="max-w-6xl mx-auto p-6 text-center text-gray-400 text-sm">
        <p>© ۲۰۲۶ فروشگاه موبو. تمامی حقوق محفوظ است.</p>
      </footer>

    </div>
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}
</style>
