import { ref } from 'vue'

const BASE_URL = 'https://berita-indo-api-next.vercel.app/api'

// Shared state — semua komponen berbagi allNews yang sama
const allNews = ref([])
const loading = ref(false)
const error = ref(null)

export function useNews() {
  const fetchNews = async (category = 'terbaru') => {
    if (loading.value) return // hindari fetch ganda
    loading.value = true
    error.value = null

    let endpoint = '/cnn-news'
    if (category !== 'terbaru') {
      endpoint = `/cnn-news/${category}`
    }

    try {
      const res = await fetch(BASE_URL + endpoint)
      if (!res.ok) throw new Error('Gagal mengambil data')
      const json = await res.json()
      allNews.value = (json.data || []).map((item) => ({
        ...item,
        description: item.contentSnippet || item.description || '',
      }))
    } catch (err) {
      error.value = err.message
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  return { allNews, loading, error, fetchNews }
}
