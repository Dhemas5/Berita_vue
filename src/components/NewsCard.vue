<template>
  <div class="news-link-card" @click="goToDetail">
    <div class="news-card">
      <img :src="image || 'https://via.placeholder.com/300x180'" alt="" />
      <div class="news-content">
        <h3>{{ title }}</h3>
        <p v-if="description">{{ description }}</p>
        <a
          v-if="link"
          :href="link"
          target="_blank"
          rel="noopener noreferrer"
          class="read-full-link"
          @click.stop
        >
          Baca Berita Lengkap ↗
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  id: Number,
  title: String,
  description: String,
  image: String,
  link: String,
})

const router = useRouter()

const goToDetail = () => {
  router.push(`/detail/${props.id}`)
}
</script>
