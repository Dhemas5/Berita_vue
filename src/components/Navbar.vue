<template>
  <header>
    <div class="container navbar">
      <div class="logo">
        <i class="fa-regular fa-newspaper"></i>
        <h2>Berita Kini</h2>
      </div>

      <nav>
        <button
          v-for="cat in categories"
          :key="cat.value"
          :class="{ active: activeCategory === cat.value }"
          @click="changeCategory(cat.value)"
        >
          {{ cat.label }}
        </button>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeCategory = ref('terbaru')

const categories = [
  { label: 'Beranda', value: 'terbaru' },
  { label: 'Nasional', value: 'nasional' },
  { label: 'Internasional', value: 'internasional' },
  { label: 'Olahraga', value: 'olahraga' },
  { label: 'Teknologi', value: 'teknologi' },
  { label: 'Hiburan', value: 'hiburan' },
]

const changeCategory = (category) => {
  activeCategory.value = category
  router.push({ path: '/', query: { category } })
}
</script>

<script>
export default {
  name: 'NavBar',
}
</script>
