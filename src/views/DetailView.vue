<template>
  <div>
    <!-- NAVBAR sudah ada di App.vue -->

    <section class="detail-wrapper">
      <div class="detail-content">
        <!-- ... isi tetap sama seperti sebelumnya ... -->
        <div class="breadcrumb">
          <p>Beranda</p>
          <p>></p>
          <p>Nasional</p>
          <p>></p>
          <p>Detail</p>
        </div>

        <h1 class="detail-title">{{ news?.title || 'Berita tidak ditemukan' }}</h1>

        <div class="detail-meta">
          <p>CNN Indonesia</p>
          <p>{{ formattedDate }}</p>
        </div>

        <img
          :src="news?.image?.large || news?.image?.small || 'https://via.placeholder.com/800x450'"
          class="detail-image"
          alt=""
        />

        <p class="detail-description" v-if="news?.description">
          {{ news.description }}
        </p>
        <p class="detail-description detail-description--empty" v-else>
          Deskripsi berita tidak tersedia. Baca artikel lengkap di sumber aslinya.
        </p>

        <a :href="news?.link || '#'" target="_blank" class="read-more-btn"> Baca Berita Asli ↗ </a>

        <CommentSection :newsId="id" />
      </div>

      <!-- Sidebar -->
      <div class="sidebar">
        <div class="sidebar-box">
          <div class="sidebar-title">
            <span></span>
            <h3>Berita Terpopuler</h3>
          </div>
          <PopularCard
            v-for="(item, idx) in popularNews"
            :key="idx"
            v-show="getPopularNewsId(item) >= 0"
            :id="getPopularNewsId(item)"
            :title="item.title"
            :image="item.image?.small"
          />
        </div>
      </div>
    </section>

    <!-- Related -->
    <section class="container related-bottom">
      <div class="section-title">
        <span></span>
        <h2>Berita Terkait</h2>
      </div>
      <div class="related-grid">
        <NewsCard
          v-for="(item, idx) in relatedNews"
          :key="idx"
          v-show="getRelatedNewsId(item) >= 0"
          :id="getRelatedNewsId(item)"
          :title="item.title"
          :description="item.description"
          :image="item.image?.small"
          :link="item.link"
        />
      </div>
    </section>

    <Footer />
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useNews } from '../composables/useNews.js'

import PopularCard from '../components/PopularCard.vue'
import NewsCard from '../components/NewsCard.vue'
import CommentSection from '../components/CommentSection.vue'
import Footer from '../components/Footer.vue'

const route = useRoute()
const { allNews, fetchNews } = useNews()

const id = computed(() => parseInt(route.params.id))
const news = computed(() => allNews.value[id.value])

const popularNews = computed(() => allNews.value.slice(0, 4))
const relatedNews = computed(() => allNews.value.slice(4, 7))

const getPopularNewsId = (item) => {
  const found = allNews.value.findIndex((n) => n.title === item.title)
  return found !== -1 ? found : 0
}

const getRelatedNewsId = (item) => {
  const found = allNews.value.findIndex((n) => n.title === item.title)
  return found !== -1 ? found : 4
}

const formattedDate = computed(() => {
  const dateStr = news.value?.isoDate
  const date = dateStr ? new Date(dateStr) : new Date()
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
})

onMounted(() => {
  // Fetch data jika allNews masih kosong
  if (allNews.value.length === 0) {
    fetchNews('terbaru')
  }
})
</script>
