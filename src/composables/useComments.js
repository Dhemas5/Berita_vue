import { ref, computed } from 'vue'

export function useComments(newsId) {
  const comments = ref([])
  const loading = ref(false)
  const error = ref(null)
  const newCommentText = ref('')

  // Key untuk local storage
  const storageKey = `berita_comments_${newsId}`

  // Ambil comments dari localStorage
  const fetchComments = async () => {
    loading.value = true
    error.value = null

    try {
      // Ambil dari localStorage
      const savedComments = localStorage.getItem(storageKey)
      if (savedComments) {
        comments.value = JSON.parse(savedComments)
      } else {
        // Jika tidak ada, kosong saja (tidak ada dummy data)
        comments.value = []
      }
    } catch (err) {
      error.value = err.message
      console.error('Error loading comments:', err)
      comments.value = []
    } finally {
      loading.value = false
    }
  }

  // Simpan comments ke localStorage
  const saveComments = () => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(comments.value))
    } catch (err) {
      console.error('Error saving comments:', err)
    }
  }

  // Submit comment baru
  const submitComment = () => {
    if (!newCommentText.value.trim()) {
      alert('Silakan tulis komentar terlebih dahulu!')
      return
    }

    const newComment = {
      id: comments.value.length + 1,
      avatar: 'https://i.pravatar.cc/100',
      name: 'Anda',
      time: 'Baru saja',
      text: newCommentText.value,
    }

    // Tambah ke awal array agar tampil di atas
    comments.value.unshift(newComment)
    saveComments()
    newCommentText.value = ''
    alert('Komentar berhasil dikirim!')
  }

  // Hapus comment (optional)
  const deleteComment = (id) => {
    comments.value = comments.value.filter((c) => c.id !== id)
    saveComments()
  }

  const totalComments = computed(() => comments.value.length)

  return {
    comments,
    loading,
    error,
    newCommentText,
    totalComments,
    fetchComments,
    submitComment,
    deleteComment,
  }
}
