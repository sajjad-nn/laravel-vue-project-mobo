<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const props = defineProps({
  theme: String
})

const route = useRoute()

const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 50
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const textColor = computed(() =>
  props.theme === 'light' ? '#0F172A' : '#FFFFFF'
)
</script>

<template>
  <nav
    class="fixed top-0 left-0 w-full z-50 flex items-center justify-between transition-all duration-300"
    :class="scrolled ? 'py-5 px-6 md:px-12 backdrop-blur-md bg-opacity-10' : 'py-8 px-6 md:px-12'"
    :style="{ color: textColor }"
  >

    <!-- لوگو -->
    <RouterLink
      to="/"
      class="font-sans font-black text-xl md:text-2xl tracking-[0.15em] uppercase"
    >
      NEXUS
    </RouterLink>

    <!-- لینک‌ها -->
    <div class="flex gap-6 md:gap-8 text-xs md:text-sm font-medium tracking-wider uppercase">

      <RouterLink
        to="/"
        class="transition-opacity hover:opacity-60"
        :class="route.path === '/' ? 'opacity-100 underline underline-offset-4' : 'opacity-70'"
      >
        Home
      </RouterLink>

      <RouterLink
        to="/login"
        class="transition-opacity hover:opacity-60"
        :class="route.path === '/login' ? 'opacity-100 underline underline-offset-4' : 'opacity-70'"
      >
        Login
      </RouterLink>

      <RouterLink
        to="/support"
        class="transition-opacity hover:opacity-60"
      >
        Support
      </RouterLink>


    </div>
  </nav>
</template>
