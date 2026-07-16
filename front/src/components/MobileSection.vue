<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'
import ParticleSystem from './ParticleSystem.vue'

const props = defineProps({
  data: Object
})

const emit = defineEmits(['active'])

const sectionRef = ref(null)
const isVisible = ref(false)

// --- Intersection Observer (فعال شدن سکشن هنگام اسکرول)
const { stop } = useIntersectionObserver(
  sectionRef,
  ([{ isIntersecting }]) => {
    if (isIntersecting) {
      isVisible.value = true
      emit('active')
    } else {
      isVisible.value = false
    }
  },
  { threshold: 0.5 }
)

onUnmounted(stop)

// --- افکت پارالکس ماوس (چرخش ۳ بعدی گوشی با حرکت ماوس)
const mouseX = ref(0)
const mouseY = ref(0)
const rotateX = ref(0)
const rotateY = ref(0)
let animFrame = null

function onMouseMove(e) {
  const rect = sectionRef.value?.getBoundingClientRect()
  if (!rect) return
  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5
  mouseX.value = x
  mouseY.value = y

  if (animFrame) cancelAnimationFrame(animFrame)
  animFrame = requestAnimationFrame(() => {
    rotateY.value = x * 25 // زاویه چرخش ملایم‌تر برای حس متالیک گوشی
    rotateX.value = -y * 25
  })
}

// --- انیمیشن شناور بودن (Float) گوشی در فضا
const floatY = ref(0)
let floatDir = 1
let floatInterval = null

onMounted(() => {
  floatInterval = setInterval(() => {
    floatY.value += floatDir * 0.3
    if (floatY.value >= 12 || floatY.value <= 0) floatDir *= -1
  }, 30)
})

onUnmounted(() => {
  clearInterval(floatInterval)
  if (animFrame) cancelAnimationFrame(animFrame)
})

// --- تنظیم رنگ متن بر اساس تم دستگاه
const textColor = computed(() =>
  props.data.theme === 'light' ? '#0F172A' : '#FFFFFF' // تغییر رنگ لایت به مشکی گجتی
)
</script>

<template>
  <section
    ref="sectionRef"
    class="h-[80dvh] snap-start relative overflow-hidden flex items-center"
    @mousemove="onMouseMove"
    :style="{ color: textColor }"
  >
    <ParticleSystem :colors="data.particles" :active="isVisible" />

    <div
      class="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden transition-all duration-700"
      :style="{
        opacity: isVisible ? 0.06 : 0, // کمی شفاف‌تر برای بک‌گراند گجت‌ها
        transform: isVisible ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(50px)',
        transition: 'opacity 1.5s ease, transform 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.2s',
        color: data.watermarkColor,
      }"
    >
      <span
        class="font-sans font-black leading-none tracking-[-0.05em] uppercase select-none"
        style="font-size: clamp(100px, 22vw, 380px);"
      >
        {{ data.watermark }}
      </span>
    </div>

    <div class="flex flex-col md:flex-row-reverse items-center justify-between gap-12 md:gap-0 max-w-[1400px] w-full h-full mx-auto px-6 md:px-12">

      <div
        class="flex-1 flex flex-col gap-6 md:gap-8 z-10 transition-all duration-700"
        :style="{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateX(0)' : 'translateX(60px)',
          transition: 'opacity 1.5s ease 0.4s, transform 1.5s ease 0.4s',
        }"
      >
        <h2
          class="font-sans text-4xl md:text-6xl font-black tracking-tight leading-tight drop-shadow-lg whitespace-pre-line"
        >
          {{ data.subtitle }}
        </h2>
        <p class="font-light text-base md:text-lg leading-relaxed drop-shadow-md whitespace-pre-line opacity-80">
          {{ data.description }}
        </p>
      </div>

      <div
        class="flex-1 flex items-end justify-center h-full transition-all duration-700"
        :style="{
          opacity: isVisible ? 1 : 0,
          transform: isVisible
            ? `translateX(0) translateY(${floatY}px)`
            : 'translateX(-100px)',
          transition: isVisible
            ? 'opacity 1.5s ease 0.6s, transform 1.5s ease 0.6s'
            : 'none',
        }"
      >
        <div
          :style="{
            transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${floatY}px) translateY(5rem)`,
            transformStyle: 'preserve-3d',
            transition: 'transform 0.1s ease-out',
          }"
        >
          <img
            :src="data.image"
            :alt="data.type + ' mobile'"
            class="h-[65vh] md:h-[80vh] w-auto max-w-none object-contain drop-shadow-2xl"
          />
        </div>
      </div>

    </div>
  </section>
  
</template>
