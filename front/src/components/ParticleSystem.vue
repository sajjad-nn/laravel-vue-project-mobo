<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  colors: Array,
  active: Boolean,
})

const particles = ref([])

function generateParticles() {
  particles.value = Array.from({ length: 25 }, (_, i) => {
    // ایجاد مقادیر تصادفی برای جهت انیمیشن گجتی
    const randomX = (Math.random() - 0.5) * 40 // حرکت به چپ یا راست
    const randomY = -(Math.random() * 50 + 20)  // حرکت به سمت بالا

    return {
      id: i,
      size: Math.random() * 3 + 1.5, // ذرات ریزتر و مینی‌مال‌تر برای حس دیجیتال
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 12 + 12,
      delay: Math.random() * -10, // تاخیر منفی برای اینکه انیمیشن از همان ابتدا در حال اجرا باشد
      color: props.colors[Math.floor(Math.random() * props.colors.length)],
      customTransform: `--move-x: ${randomX}px; --move-y: ${randomY}px;`
    }
  })
}

onMounted(generateParticles)
watch(() => props.colors, generateParticles)
</script>

<template>
  <div
    class="absolute inset-0 pointer-events-none overflow-hidden transition-opacity duration-1000"
    :class="active ? 'opacity-100' : 'opacity-0'"
  >
    <div
      v-for="p in particles"
      :key="p.id"
      class="absolute rounded-full opacity-40 blur-[0.5px]"
      :style="[
        p.customTransform,
        {
          width: p.size + 'px',
          height: p.size + 'px',
          left: p.x + '%',
          top: p.y + '%',
          background: p.color,
          animation: `tech-float ${p.duration}s ${p.delay}s infinite ease-in-out alternate`,
        }
      ]"
    />
  </div>
</template>

<style scoped>
@keyframes tech-float {
  0% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.2;
  }
  100% {
    /* استفاده از متغیرهای CSS برای حرکت داینامیک ذرات */
    transform: translateY(var(--move-y)) translateX(var(--move-x));
    opacity: 0.6;
  }
}
</style>
