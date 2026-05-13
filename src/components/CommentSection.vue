<template>
  <div class="comment-section">
    <div class="comment-title">
      <span></span>
      <h3>Komentar ({{ totalComments }})</h3>
    </div>

    <div class="comment-input">
      <img src="https://i.pravatar.cc/100" alt="Avatar" />
      <div style="width: 100%">
        <textarea
          v-model="newCommentText"
          rows="4"
          placeholder="Apa pendapat anda tentang berita ini?"
        ></textarea>
        <button class="comment-btn" @click="submitComment">Kirim</button>
      </div>
    </div>

    <!-- Comments List -->
    <div v-if="loading" class="loading-text">Memuat komentar...</div>
    <div v-else-if="error" class="error-text">{{ error }}</div>
    <div v-else>
      <div v-if="comments.length === 0" class="no-comments">
        <p>Belum ada komentar. Jadilah yang pertama berkomentar!</p>
      </div>
      <div v-else>
        <div class="comment-item" v-for="comment in comments" :key="comment.id">
          <img :src="comment.avatar" :alt="comment.name" />
          <div class="comment-body">
            <h4>{{ comment.name }} • {{ comment.time }}</h4>
            <p>{{ comment.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useComments } from '../composables/useComments.js'

const props = defineProps({
  newsId: { type: Number, default: 0 },
})

const { comments, loading, error, newCommentText, totalComments, fetchComments, submitComment } =
  useComments(props.newsId)

onMounted(() => {
  fetchComments()
})
</script>

<style scoped>
.loading-text {
  text-align: center;
  padding: 20px;
  color: #999;
  font-style: italic;
}

.error-text {
  text-align: center;
  padding: 20px;
  color: #d32f2f;
}

.no-comments {
  text-align: center;
  padding: 30px 20px;
  background: #f5f5f5;
  border-radius: 8px;
  color: #999;
  font-style: italic;
}

.no-comments p {
  margin: 0;
}
</style>
