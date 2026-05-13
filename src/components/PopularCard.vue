<template>
  <router-link :to="`/detail/${id}`" class="popular-card">
    <img :src="image || 'https://via.placeholder.com/120x80'" alt="" />
    <div>
      <h3>{{ title }}</h3>
      <p>Nasional • {{ date }}</p>
    </div>
  </router-link>
</template>

<script setup>
defineProps({
  id: Number,
  title: String,
  image: String,
  date: { type: String, default: () => new Date().toLocaleDateString('id-ID') },
})
</script>
