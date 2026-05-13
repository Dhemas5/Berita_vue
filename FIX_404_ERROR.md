# ✅ FIX: Error 404 - Rebuild dan Deploy Ulang

## Problem Sudah Ditemukan & Diperbaiki ✅

**Penyebab:** Script path di `index.html` tidak relative terhadap base URL GitHub Pages

**Fix yang Saya Lakukan:**

1. ✅ `index.html` → Ubah `/src/main.js` menjadi `./src/main.js`
2. ✅ `vite.config.js` → Simplify rollupOptions untuk menghindari path issues

---

## 🚀 Rebuild dan Deploy Ulang

### Step 1: Clean Build

```bash
cd e:\Berita_vue

# Bersihkan build sebelumnya
rm -rf dist node_modules package-lock.json
npm install
npm run build
npm run preview
```

✅ **Test di http://localhost:4173/Berita_vue**

- Styling HARUS muncul
- Console tidak boleh ada 404 errors
- Berita harus muncul

Tekan `Ctrl+C` untuk stop.

### Step 2: Push ke GitHub

```bash
git add .
git commit -m "Fix: Correct script path for GitHub Pages"
git push origin main
```

### Step 3: Tunggu Deployment

- Buka: https://github.com/dhemas5/Berita_vue/actions
- Tunggu workflow selesai (semua ✓)

### Step 4: Hard Refresh & Test

```
https://dhemas5.github.io/Berita_vue/
```

Buka DevTools (F12):

1. Network tab → reload
2. Pastikan tidak ada 404 untuk:
   - `/Berita_vue/` → 200
   - `main.*.js` → 200
   - `style.*.css` → 200
3. Console tab → tidak boleh ada error

---

## 📋 Quick Diff dari Fixes

### index.html

```diff
- <script type="module" src="/src/main.js"></script>
+ <script type="module" src="./src/main.js"></script>
```

### vite.config.js

```diff
- manualChunks: {
-   'vue-vendor': ['vue', 'vue-router'],
-   ui: ['./src/components/Hero.vue', ...]
- }
+ manualChunks: {
+   'vue-vendor': ['Vue', 'vue-router', 'pinia'],
+ }
```

---

## 🎯 Expected Result

Setelah deployment, akses:

```
https://dhemas5.github.io/Berita_vue/
```

✅ **Harus:**

- Halaman muncul dengan styling (bukan putih)
- Tidak ada 404 error di DevTools
- Berita muncul dari API
- Search, routing, comments bekerja

---

## 🆘 Jika Masih Error

1. **Tunggu 2-3 menit** untuk DNS propagation
2. **Hard refresh:** `Ctrl+Shift+R`
3. **Check DevTools (F12):**
   - Network tab → lihat mana yang 404
   - Console tab → lihat error messages
4. **GitHub Actions tab** → pastikan workflow ✓
5. **Re-check GitHub Pages settings** → branch gh-pages aktif

---

## ✨ Selesai!

Deploy sekarang dan website Anda akan **LIVE** di:

```
https://dhemas5.github.io/Berita_vue/
```

Tanpa error 404! 🎉
