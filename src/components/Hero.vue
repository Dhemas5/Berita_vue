<template>
  <section class="hero-wrapper">
    <div class="container hero">
      <!-- LEFT -->
      <div class="hero-left">
        <p class="headline-label">Headline</p>
        <h1>{{ current.title || 'Loading...' }}</h1>
        <p>{{ current.description || 'Baca berita lengkap di sumber asli.' }}</p>

        <div class="hero-date">
          <i class="fa-regular fa-calendar"></i>
          <span>{{ formattedDate }}</span>
        </div>

        <router-link :to="`/detail/${idx}`" class="read-more"> Baca Selengkapnya ↗ </router-link>
      </div>

      <!-- RIGHT -->
      <div class="hero-right">
        <img :src="current.image?.large || current.image?.small || placeholder" alt="Headline" />
      </div>
    </div>

    <!-- SLIDER CONTROL -->
    <div class="slider-control">
      <button @click="prev">
        <i class="fa-solid fa-chevron-left"></i>
      </button>
      <span>{{ idx + 1 }}</span>
      <span>dari</span>
      <span>{{ total }}</span>
      <button @click="next">
        <i class="fa-solid fa-chevron-right"></i>
      </button>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  news: { type: Array, required: true },
})

const idx = ref(0)
const placeholder = 'https://via.placeholder.com/800x420'

const total = computed(() => Math.min(props.news.length, 5))
const current = computed(() => props.news[idx.value] || {})

const formattedDate = computed(() =>
  new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
)

const next = () => {
  if (total.value === 0) return
  idx.value = (idx.value + 1) % total.value
}

const prev = () => {
  if (total.value === 0) return
  idx.value = (idx.value - 1 + total.value) % total.value
}

let interval

// Mulai interval saat data sudah tersedia
watch(
  () => props.news.length,
  (len) => {
    if (len > 0 && !interval) {
      interval = setInterval(next, 5000)
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  clearInterval(interval)
})
</script>

<script>
export default {
  name: 'HeroSection',
}
</script>
