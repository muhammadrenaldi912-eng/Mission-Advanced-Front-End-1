# 🎬 Chill App — Platform Streaming Video

Chill App adalah aplikasi web streaming video yang dibangun dengan **React + Vite**.
Aplikasi ini menampilkan daftar film & series dengan fitur watchlist, filter genre,
melanjutkan tonton, dan profil pengguna.

---

## 🚀 Cara Instalasi & Menjalankan Proyek

### Prasyarat
- **Node.js** versi 18 atau lebih baru
- **npm** (biasanya sudah terinstal bersama Node.js)

### Langkah Instalasi

```bash
# 1. Clone repository
git clone <url-repository>

# 2. Masuk ke folder proyek
cd Mision-Intermediate-Front-End-1b

# 3. Install semua dependensi
npm install

# 4. Salin file environment (opsional, untuk konfigurasi API)
# Buat file .env di root proyek dengan isi:
# VITE_API_BASE_URL=https://api-chill-app.example.com/api

# 5. Jalankan dev server
npm run dev
```

### Perintah yang Tersedia

| Perintah          | Kegunaan                                |
|-------------------|-----------------------------------------|
| `npm run dev`     | Jalankan development server (localhost) |
| `npm run build`   | Build untuk production                  |
| `npm run preview` | Preview hasil build                     |
| `npm run lint`    | Cek kualitas kode dengan ESLint         |

---

## ✨ Fitur Utama

### 🏠 Dashboard (Beranda)
- Hero banner dengan tombol Main dan Selengkapnya
- Slider "Melanjutkan Tonton Film" (landscape cards)
- Slider "Top Rating", "Trending", dan "Rilis Baru" (portrait cards)

### 🎬 Halaman Film & Series
- Filter genre via dropdown (Aksi, Komedi, Drama, dll)
- Hover card dengan preview, tombol play, dan tombol watchlist
- Modal detail lengkap (sinopsis, cast, genre, rating)

### ❤️ Daftar Saya (Watchlist)
- Tambah/hapus film dari watchlist via tombol ✓/✕
- Data tersimpan di localStorage (persist setelah refresh)
- Halaman khusus menampilkan semua film di watchlist

### ▶️ Melanjutkan Tonton
- Klik "Play" → film otomatis pindah ke urutan pertama
- Data tersimpan di localStorage

### 👤 Profil Pengguna
- Ubah nama, password, dan foto profil
- Upload foto dengan validasi ukuran (maks 2MB)
- Status premium / non-premium

### 💎 Premium
- Popup Premium saat mengakses konten premium
- Halaman paket langganan dan pembayaran

---

## 📁 Struktur Folder

```
src/
├── assets/              # Gambar & ikon statis
├── component/           # Komponen reusable (Card, Modal, Navbar, dll)
├── hooks/               # Custom React Hooks (useWatchlist, useFilms, dll)
├── services/api/        # Layer API (Axios instance, film service)
├── pages/               # Halaman-halaman aplikasi
│   ├── login/           # Login
│   ├── register/        # Register
│   ├── dashboard/       # Beranda
│   ├── film/            # Halaman Film
│   ├── series/          # Halaman Series
│   ├── daftar-saya/     # Watchlist
│   ├── menu-profil/     # Profil Pengguna
│   ├── menu-premium/    # Paket Premium
│   ├── menu-Pembayaran/ # Pembayaran
│   ├── video-player/    # Pemutar Video
│   └── data-film/       # Data statis (mock API)
└── main.jsx             # Entry point + Router
```

---

## 🛠️ Tech Stack

- **React** 19 — Library UI berbasis komponen
- **Vite** 8 — Build tool super cepat
- **React Router DOM** 7 — Navigasi SPA (Single Page Application)
- **Axios** — HTTP client untuk koneksi API
- **localStorage** — Penyimpanan data lokal (watchlist, profil)

---

## 📖 Dokumentasi Lebih Lanjut

Lihat file [FEATURES.md](./FEATURES.md) untuk dokumentasi lengkap arsitektur,
alur data, dan daftar fitur CRUD.

---

## 📝 Lisensi

Proyek ini dibuat untuk keperluan pembelajaran (Mission Intermediate Front End 1B).
