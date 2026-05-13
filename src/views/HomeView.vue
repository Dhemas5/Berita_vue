<template>
  <div>
    <!-- NAVBAR dipindah ke App.vue, jadi tidak perlu di sini -->
    <!-- HERO -->
    <Hero :news="allNews" />

    <!-- POPULAR -->
    <section class="container">
      <div class="section-title">
        <span></span>
        <h2>Berita Terpopuler</h2>
      </div>
      <div class="popular-grid">
        <PopularCard
          v-for="(item, idx) in popularNews"
          :key="idx"
          :id="idx"
          :title="item.title"
          :image="item.image?.small"
        />
      </div>
    </section>

    <!-- REKOMENDASI -->
    <section class="container recommendation-section">
      <div class="recommend-header">
        <div class="section-title">
          <span></span>
          <h2>Rekomendasi Untuk Anda</h2>
        </div>

        <div class="search-box">
          <input v-model="searchKeyword" type="text" placeholder="Cari disini..." />
          <i class="fa-solid fa-magnifying-glass"></i>
        </div>
      </div>

      <div class="news-grid">
        <NewsCard
          v-for="(item, idx) in displayedNews"
          :key="idx"
          :id="getOriginalIndex(item)"
          :title="item.title"
          :description="item.description"
          :image="item.image?.small"
          :link="item.link"
        />
      </div>
    </section>

    <!-- BANNER -->
    <section class="container banner">
      <div class="banner-content">
        <div>
          <h2>Petualangan Edukatif bersama Malang Mbois City Tour!</h2>
          <p>Jelajahi Kota Malang bersama pengalaman wisata terbaik.</p>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useNews } from '../composables/useNews.js'

import Hero from '../components/Hero.vue'
import PopularCard from '../components/PopularCard.vue'
import NewsCard from '../components/NewsCard.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const { allNews, fetchNews } = useNews()

const searchKeyword = ref('')

onMounted(() => {
  const category = route.query.category || 'terbaru'
  fetchNews(category)
})

watch(
  () => route.query.category,
  (newCat) => {
    if (newCat) fetchNews(newCat)
  },
)

const popularNews = computed(() => allNews.value.slice(0, 3))

const displayedNews = computed(() => {
  if (!searchKeyword.value.trim()) {
    return allNews.value.slice(3, 11)
  }
  return allNews.value.filter((item) =>
    item.title?.toLowerCase().includes(searchKeyword.value.toLowerCase()),
  )
})

const getOriginalIndex = (item) => {
  return allNews.value.findIndex((n) => n.title === item.title)
}
</script>
