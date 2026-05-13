# Berita Vue 📰

Aplikasi portal berita Indonesia dengan Vue 3 dan Vite. Menampilkan berita terkini dari CNN Indonesia dengan kategori lengkap.

## 🚀 Live Demo

[Lihat Live Demo di GitHub Pages](https://username.github.io/Berita_vue)

## ✨ Fitur Utama

- 📰 Menampilkan berita terkini dari API CNN Indonesia
- 🏠 Home page dengan hero slider dan berita populer
- 🔍 Fitur pencarian berita real-time
- 📱 Responsive design untuk semua perangkat
- 💬 Comment section per berita
- 🏷️ Kategori berita (Nasional, Internasional, Olahraga, Teknologi, Hiburan)
- 📖 Detail berita lengkap dengan sidebar populer

## 📋 Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)

## 🌐 Recommended Browser Setup

- **Chromium-based** (Chrome, Edge, Brave):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
- **Firefox**:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)

## 📦 Project Setup

```sh
npm install
```

### 🏃 Development

```sh
npm run dev
```

Akses di: `http://localhost:5173/Berita_vue`

### 🏗️ Production Build

```sh
npm run build
```

Output akan berada di folder `dist/`

### 👁️ Preview Build

```sh
npm run preview
```

### 🔍 Lint

```sh
npm run lint
```

## 🚀 Deployment ke GitHub Pages

### 1. Setup Repository

Pastikan repository sudah ada di GitHub dengan nama `Berita_vue`

### 2. Configure Base URL

File `vite.config.js` sudah dikonfigurasi dengan:

```javascript
base: '/Berita_vue/'
```

### 3. Push ke GitHub

```sh
git add .
git commit -m "Setup untuk GitHub Pages"
git push origin main
```

### 4. Automatic Deployment

GitHub Actions workflow (`.github/workflows/deploy.yml`) akan:

- Otomatis trigger saat push ke branch `main`
- Build project
- Deploy ke `gh-pages` branch

### 5. Enable GitHub Pages

1. Buka **Settings** → **Pages**
2. Pilih **Deploy from a branch**
3. Pilih branch `gh-pages`
4. Klik **Save**

Aplikasi akan accessible di: `https://username.github.io/Berita_vue`

## 📱 Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **Vite** - Next generation frontend tooling
- **Vue Router** - Routing
- **Pinia** - State management
- **CSS3** - Styling with responsive design

## 📡 API

Menggunakan API dari: `https://berita-indo-api-next.vercel.app/api`

### Endpoints

- `/cnn-news` - Berita terbaru
- `/cnn-news/nasional` - Berita nasional
- `/cnn-news/internasional` - Berita internasional
- `/cnn-news/olahraga` - Berita olahraga
- `/cnn-news/teknologi` - Berita teknologi
- `/cnn-news/hiburan` - Berita hiburan

## 📂 Project Structure

```
src/
├── components/      # Reusable components
├── composables/     # Shared logic (useNews, useComments)
├── router/          # Vue Router configuration
├── stores/          # Pinia state management
├── views/           # Page components
├── assets/          # CSS dan static files
└── main.js          # Entry point

.github/workflows/   # GitHub Actions CI/CD
public/              # Static files
```

## ⚙️ Konfigurasi

Lihat [Vite Configuration Reference](https://vite.dev/config/).

## 📄 License

MIT

## 🤝 Contributing

Contributions welcome! Feel free to open issues dan pull requests.

## 📞 Support

Jika ada pertanyaan atau masalah, silakan buat issue di repository ini.
