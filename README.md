# 🎬 Chill App — Platform Streaming Video

**Chill App** adalah aplikasi web streaming video (mirip Netflix/Disney+) yang dibangun menggunakan **React 19 + Vite 8**. Aplikasi ini menampilkan daftar film & series lengkap dengan fitur CRUD, watchlist, filter genre, melanjutkan tonton, profil pengguna, langganan premium, dan video player kustom.

> **Mission**: Advanced Front End 1  
> **Terakhir diperbarui**: 13 Agustus 2026

---

## 📋 Daftar Isi

- [Cara Instalasi & Menjalankan Proyek](#-cara-instalasi--menjalankan-proyek)
- [Environment Variable](#-environment-variable)
- [Fitur Utama](#-fitur-utama)
- [Tech Stack](#-tech-stack)
- [Arsitektur Folder](#-arsitektur-folder)
- [Routing (Navigasi Halaman)](#-routing-navigasi-halaman)
- [Alur Data & State Management](#-alur-data--state-management)
- [Integrasi MockAPI](#-integrasi-mockapi)
- [Komponen Reusable](#-komponen-reusable)
- [Custom Hooks](#-custom-hooks)
- [Data Layer (Mock Data Statis)](#-data-layer-mock-data-statis)
- [Penyimpanan Lokal (localStorage)](#-penyimpanan-lokal-localstorage)
- [Statistik Proyek](#-statistik-proyek)
- [Dokumentasi Lanjutan](#-dokumentasi-lanjutan)
- [Lisensi](#-lisensi)

---

## 🚀 Cara Instalasi & Menjalankan Proyek

### Prasyarat

| Software    | Versi Minimum | Keterangan                              |
|-------------|---------------|-----------------------------------------|
| **Node.js** | v18+          | Runtime JavaScript                      |
| **npm**     | v9+           | Package manager (terinstal dengan Node) |

### Langkah Instalasi

```bash
# 1. Clone repository
git clone <url-repository>

# 2. Masuk ke folder proyek
cd "Mission Advanced Front End 1 - Copy"

# 3. Install semua dependensi
npm install

# 4. Jalankan development server
npm run dev
```

Setelah server berjalan, buka browser dan akses:
```
http://localhost:5173
```

### Perintah yang Tersedia

| Perintah          | Kegunaan                                         |
|-------------------|--------------------------------------------------|
| `npm run dev`     | Jalankan development server (hot reload)          |
| `npm run build`   | Build production bundle ke folder `dist/`         |
| `npm run preview` | Preview hasil build production secara lokal       |
| `npm run lint`    | Cek kualitas kode dengan ESLint                   |

---

## 🔐 Environment Variable

Buat file `.env` di root proyek (sudah tersedia):

```env
VITE_API_URL=https://6a7b10648c69b3eb4a17d744.mockapi.io/api/v1
```

> **Catatan:** Prefix `VITE_` wajib digunakan agar variabel dapat diakses di sisi client melalui `import.meta.env.VITE_API_URL`.

---

## ✨ Fitur Utama

### 🔑 Autentikasi
| Fitur | Deskripsi |
|-------|-----------|
| **Login** | Form username + password dengan toggle visibility (eye icon) |
| **Register** | Form dengan validasi konfirmasi password |
| **Login Google** | UI only (belum terintegrasi OAuth) |

### 🏠 Dashboard (Beranda)
- Hero banner "Duty After School" dengan tombol **Mulai** dan **Selengkapnya**
- **4 slider carousel**:
  - 🎞️ Melanjutkan Tonton Film (kartu landscape)
  - ⭐ Top Rating Film dan Series Hari Ini (kartu portrait — data dari **MockAPI**)
  - 🔥 Film Trending (kartu portrait)
  - 🆕 Rilis Baru (kartu portrait)
- Tombol panah kiri/kanan untuk navigasi slider (`scrollLeft ± 500px`)
- Modal detail film + popup premium

### 🎬 Halaman Film
- Hero banner "Avatar The Way of Water"
- **Filter genre** via dropdown (14 genre, 2 kolom)
- **5 slider carousel** menggunakan komponen `SectionSlider` (panah smooth transition)
- Genre disimpan di **URL Query Params**: `?genre=NamaGenre` (via `useSearchParams`)
- Genre data berupa **Array 3 string** per film — filter menggunakan `.some()`
- **Premium bypass**: jika `status_premium === "aktif"`, popup premium tidak muncul
- Modal detail film dengan hero landscape otomatis via `getLandscapeImage()`

### 📺 Halaman Series
- Hero banner "Happiness"
- **Filter genre** via dropdown + URL Query Params (sama seperti halaman Film)
- **5 slider carousel** menggunakan `SectionSlider`
- Modal **DetailSeries** dengan daftar 5 episode (progress bar per episode)
- Klik "Mulai" → navigasi ke `/video-player`

### ❤️ Daftar Saya (Watchlist)
- **CRUD via MockAPI** (`/watchlist` endpoint):
  - `GET` — Ambil semua film di watchlist
  - `POST` — Tambah film ke watchlist
  - `DELETE` — Hapus film dari watchlist
- Grid layout (bukan slider)
- Empty state: pesan "Belum ada film di Daftar Saya"
- Toast notification untuk feedback pengguna

### ▶️ Melanjutkan Tonton
- Klik **Play** → film otomatis dipindahkan ke urutan pertama
- Data tersimpan di **localStorage** (persist setelah refresh)
- Mapping gambar landscape otomatis via `getLandscapeImage()` helper

### 👤 Profil Pengguna
- **2-column layout**: Profil (kiri) + Status Langganan (kanan)
- Edit: nama, email (read-only), kata sandi
- Upload foto profil dengan **HTML5 Canvas compression** (maks 800px, JPEG 0.6, upload maks **5MB**)
- Sinkronisasi avatar ke Navbar via **custom event** `avatarBerubah`
- Preview "Daftar Saya" (6 film) dengan link "Lihat Semua"

### 💎 Premium & Pembayaran
- **Halaman Premium**: 3 paket langganan (Individual, Berdua, Keluarga)
- **Halaman Pembayaran** (2-step flow):
  1. Pilih metode pembayaran (Kartu Debit/Kredit atau BCA Virtual Account)
  2. Konfirmasi + countdown timer **15 menit** + kode pembayaran (copy ke clipboard)
- Popup Premium muncul saat mengakses konten premium (bypass jika sudah langganan)

### 🎥 Video Player
- **Video source**: Big Buck Bunny (test video) dengan poster Ted Lasso
- **Kontrol lengkap**: Play/Pause, Rewind ±10 detik, Progress bar (seek), Volume slider + mute
- **Fitur tambahan**: Kecepatan (0.5x–1.5x), Audio & Subtitle panel, Episode list sidebar, Fullscreen
- Auto-hide controls setelah 3 detik (saat playing)

### 🔔 Toast Notification
- Komponen global untuk notifikasi feedback (success/error/info)
- Auto-dismiss setelah **3 detik**
- Animasi slide-in dengan backdrop blur

---

## 🛠️ Tech Stack

| Teknologi           | Versi     | Kegunaan                                |
|---------------------|-----------|-----------------------------------------|
| **React**           | ^19.2.7   | Library UI berbasis komponen            |
| **React DOM**       | ^19.2.7   | Rendering ke browser DOM                |
| **React Router DOM**| ^7.18.1   | Navigasi SPA (Single Page Application)  |
| **Vite**            | ^8.1.1    | Build tool & development server         |
| **Axios**           | ^1.19.0   | HTTP client untuk koneksi REST API      |
| **Font Awesome**    | 6.4.0     | Icon library (via CDN di `index.html`)  |

---

## 📁 Arsitektur Folder

```
project-root/
├── .env                              # Environment variable (VITE_API_URL)
├── index.html                        # Entry HTML + Font Awesome CDN
├── package.json                      # Dependencies & scripts
├── vite.config.js                    # Konfigurasi Vite
├── FEATURES.md                       # Dokumentasi arsitektur lengkap
├── README.md                         # Dokumentasi ini
│
├── public/
│   ├── favicon.svg                   # Favicon aplikasi
│   └── icons.svg                     # Koleksi ikon SVG
│
└── src/
    ├── main.jsx                      # Entry point + Router setup (BrowserRouter)
    │
    ├── assets/                       # Gambar, ikon SVG, dan media statis
    │   ├── hero.png                  # Hero image utama
    │   ├── Lanscape-foto/            # 31 foto landscape untuk CardLandscape
    │   ├── icon-dashboard/           # Ikon dashboard
    │   ├── img-dasboar-film/         # Poster film & series (portrait + landscape)
    │   ├── img-foto-login-reg/       # Gambar halaman login/register
    │   ├── svg-global/               # 20+ Ikon SVG global
    │   └── svg-vidio-player/         # 9 Ikon SVG video player
    │
    ├── component/                    # Komponen UI Reusable (9 komponen)
    │   ├── CardPortrait.jsx/.css     # Kartu film vertikal (poster portrait)
    │   ├── CardLandscape.jsx/.css    # Kartu film horizontal (landscape + rating)
    │   ├── DetailFilm.jsx/.css       # Modal popup detail film
    │   ├── DetailSeries.jsx/.css     # Modal popup detail series + episode list
    │   ├── GenreDropdown.jsx/.css    # Dropdown filter genre (2 kolom, 14 genre)
    │   ├── PremiumPopup.jsx/.css     # Popup ajakan berlangganan premium
    │   ├── navbar.jsx/.css           # Navigasi atas (logo, menu, profil dropdown)
    │   ├── Toast.jsx/.css            # Toast notification global
    │   └── footer.jsx/.css           # Footer (genre grid, bantuan, copyright)
    │
    ├── hooks/                        # Custom React Hooks
    │   ├── useFilms.js               # Fetch film dari API + fallback lokal + CRUD
    │   ├── useWatchlist.js           # CRUD Daftar Saya via MockAPI
    │   └── useMelanjutkanTonton.js   # Melanjutkan Tonton + landscape mapping
    │
    ├── utils/                        # Helper utilities
    │   └── getImageMapping.js        # Mapping judul film → gambar landscape
    │
    ├── services/                     # Layer service (koneksi API)
    │   └── api/
    │       ├── axiosInstance.js       # Konfigurasi Axios (base URL, interceptors)
    │       ├── filmService.js        # CRUD film: GET, GET/:id, POST, PUT, DELETE
    │       ├── watchlistService.js   # CRUD watchlist: GET, POST, DELETE
    │       └── userService.js        # User: GET, PUT (premium + profil)
    │
    └── pages/                        # Halaman-halaman utama
        ├── global.css                # CSS global
        ├── login/                    # Halaman Login
        ├── register/                 # Halaman Register
        ├── dashboard/                # Halaman Beranda (Dashboard)
        ├── film/                     # Halaman Film
        ├── series/                   # Halaman Series
        ├── daftar-saya/              # Halaman Daftar Saya (Watchlist)
        ├── menu-profil/              # Halaman Profil Pengguna
        ├── menu-premium/             # Halaman Paket Premium
        ├── menu-Pembayaran/          # Halaman Pembayaran (2-step)
        ├── video-player/             # Halaman Pemutar Video
        └── data-film/                # Data statis film & series (mock data)
```

---

## 🗺️ Routing (Navigasi Halaman)

Routing didefinisikan di `src/main.jsx` menggunakan **BrowserRouter + Routes**:

| Path             | Komponen       | Deskripsi                        |
|------------------|----------------|----------------------------------|
| `/`              | `Login`        | Halaman login (entry point)      |
| `/register`      | `Register`     | Halaman registrasi akun baru     |
| `/dashboard`     | `Dashboard`    | Beranda utama (hero + slider)    |
| `/film`          | `Film`         | Daftar film + filter genre       |
| `/series`        | `Series`       | Daftar series + filter genre     |
| `/daftar-saya`   | `DaftarSaya`   | Halaman watchlist pengguna       |
| `/menuProfile`   | `MenuProfil`   | Halaman profil pengguna          |
| `/menuPremium`   | `MenuPremium`  | Halaman paket premium            |
| `/pembayaran`    | `Pembayaran`   | Halaman pembayaran (2-step flow) |
| `/video-player`  | `VideoPlayer`  | Halaman pemutar video kustom     |

---

## 🔄 Alur Data & State Management

### Sumber Data Utama

```
┌─────────────────────────────────────────────────────┐
│                  MockAPI (REST)                      │
│  VITE_API_URL/films     — Data film/series           │
│  VITE_API_URL/watchlist — Data watchlist              │
│  VITE_API_URL/users     — Data user                  │
└──────────────────────┬──────────────────────────────┘
                       │ Axios (HTTP Request)
                       ▼
┌──────────────────────────────────────────────────────┐
│              Service Layer (services/api/)            │
│  filmService.js      → getFilms, addFilm, etc.       │
│  watchlistService.js → getWatchlist, addToWatchlist   │
│  userService.js      → getUsers, updateUserProfile    │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────────────┐
│              Custom Hooks (hooks/)                    │
│  useFilms(fallback)          → films, CRUD functions  │
│  useWatchlist()              → daftarSaya, toggle      │
│  useMelanjutkanTonton(data)  → listTonton, play       │
└──────────────────────┬──────────────────────────────┘
                       │ React State (useState)
                       ▼
┌──────────────────────────────────────────────────────┐
│              Pages (Dashboard, Film, Series, etc.)    │
│  Menggunakan hooks untuk mengambil & mengelola data   │
└──────────────────────┬──────────────────────────────┘
                       │ Props
                       ▼
┌──────────────────────────────────────────────────────┐
│              Components (Card, Modal, Navbar, etc.)   │
│  Menampilkan data visual ke pengguna                  │
└──────────────────────────────────────────────────────┘
```

### Fallback Mechanism (useFilms)

```
API Request (MockAPI)
    ├── ✅ Sukses → Gunakan data API
    └── ❌ Gagal  → Gunakan dataFallback (data statis lokal)
                    + Set state error untuk notifikasi
```

> **Anti-pattern Prevention**: Hook menggunakan `mounted` flag untuk mencegah state update pada unmounted component, dan `await Promise.resolve()` untuk menghindari cascading render warning.

### Event-Based Communication

```
MenuProfil (ubah foto) ──dispatchEvent("avatarBerubah")──► Navbar (update avatar)
```

> Navbar mendengarkan custom event `avatarBerubah` via `addEventListener` untuk sinkronisasi foto profil secara real-time tanpa refresh halaman.

---

## 🌐 Integrasi MockAPI

### Axios Instance (`axiosInstance.js`)

| Konfigurasi | Nilai |
|-------------|-------|
| **Base URL** | Dari `import.meta.env.VITE_API_URL` (fallback hardcoded) |
| **Timeout** | 10.000ms (10 detik) |
| **Headers** | `Content-Type: application/json` |
| **Request Interceptor** | Auto-inject `Authorization: Bearer <token>` dari localStorage |
| **Response Interceptor** | Handle error: 401 (hapus token), 404, 500+, Network error |

### Endpoint REST API

#### Film (`/films`)
| Method     | Endpoint      | Fungsi Service          | Keterangan                     |
|------------|---------------|-------------------------|--------------------------------|
| **GET**    | `/films`      | `getFilms()`            | Ambil seluruh daftar film      |
| **GET**    | `/films/:id`  | `getFilmById(id)`       | Ambil detail 1 film            |
| **POST**   | `/films`      | `addFilm(payload)`      | Tambah film baru               |
| **PUT**    | `/films/:id`  | `updateFilm(id, data)`  | Update data film               |
| **DELETE** | `/films/:id`  | `deleteFilm(id)`        | Hapus film                     |

#### Watchlist (`/watchlist`)
| Method     | Endpoint          | Fungsi Service              | Keterangan                   |
|------------|-------------------|-----------------------------|------------------------------|
| **GET**    | `/watchlist`      | `getWatchlist()`            | Ambil daftar watchlist       |
| **POST**   | `/watchlist`      | `addToWatchlist(filmData)`  | Tambah ke watchlist          |
| **DELETE** | `/watchlist/:id`  | `removeFromWatchlist(id)`   | Hapus dari watchlist         |

#### User (`/users`)
| Method     | Endpoint      | Fungsi Service                    | Keterangan                   |
|------------|---------------|-----------------------------------|------------------------------|
| **GET**    | `/users`      | `getUsers()`                      | Ambil semua user             |
| **GET**    | `/users/:id`  | `getUserById(id)`                 | Ambil detail user            |
| **PUT**    | `/users/:id`  | `updateUserPremium(id, bool)`     | Update status premium        |
| **PUT**    | `/users/:id`  | `updateUserProfile(id, data)`     | Update profil user           |

### Schema Data Film (MockAPI Resource `/films`)

| Field        | Tipe     | Deskripsi                                          |
|--------------|----------|----------------------------------------------------|
| `id`         | String   | ID unik film (auto-generated)                      |
| `judul`      | String   | Judul film/series                                  |
| `gambar`     | String   | URL gambar poster/thumbnail                        |
| `genre`      | Array    | Kategori genre (`["Aksi", "Komedi", "Drama"]`)     |
| `rating`     | String   | Nilai rating (contoh: `"4.5"`)                     |
| `deskripsi`  | String   | Sinopsis ringkas                                   |
| `epesodebaru`| Boolean  | Badge "Episode Baru" (`true`/`false`)              |
| `top10`      | Boolean  | Badge "Top 10" (`true`/`false`)                    |
| `premium`    | Boolean  | Status konten Premium                              |
| `tahun`      | String   | Tahun rilis                                        |
| `durasi`     | String   | Estimasi durasi (contoh: `"2j 29m"`)               |
| `ratingUmur` | String   | Batas usia (contoh: `"13+"`, `"18+"`)              |

---

## 🧩 Komponen Reusable

| Komponen | File | Dipakai di | Deskripsi |
|----------|------|------------|-----------|
| **CardPortrait** | `component/CardPortrait.jsx` | Dashboard, Film, Series, Daftar Saya, Profil | Kartu film vertikal dengan hover popup (600ms delay), boundary clamping, mobile click toggle |
| **CardLandscape** | `component/CardLandscape.jsx` | Dashboard, Film, Series | Kartu film horizontal dengan rating, progress bar, hover popup, mobile click toggle |
| **DetailFilm** | `component/DetailFilm.jsx` | Dashboard, Film, Daftar Saya, Profil | Modal detail film: hero landscape otomatis, sinopsis, cast, genre, rekomendasi |
| **DetailSeries** | `component/DetailSeries.jsx` | Series | Modal detail series: 5 episode statis, progress bar per episode |
| **GenreDropdown** | `component/GenreDropdown.jsx` | Film, Series | Dropdown filter 14 genre dalam 2 kolom |
| **PremiumPopup** | `component/PremiumPopup.jsx` | Dashboard, Film, Daftar Saya, Profil, VideoPlayer | Popup ajakan upgrade premium (6 keuntungan + CTA) |
| **Navbar** | `component/navbar.jsx` | Semua halaman (kecuali Login, Register, VideoPlayer) | Navigasi atas, profil dropdown, avatar dinamis |
| **Toast** | `component/Toast.jsx` | Global | Notifikasi toast (success/error/info) auto-dismiss 3 detik |
| **Footer** | `component/footer.jsx` | Semua halaman (kecuali Login, Register, VideoPlayer) | Genre grid, bantuan, accordion mobile |
| **SectionSlider** | Internal di `film.jsx` & `series.jsx` | Film, Series | Slider dengan panah smooth transition, support portrait & landscape |

---

## 🪝 Custom Hooks

### `useFilms(dataFallback)`
Mengambil data film dari MockAPI dengan mekanisme fallback ke data lokal.

```js
const { films, loading, error, refreshFilms, createFilm, editFilm, removeFilm } = useFilms(dataFallback);
```

| Return Value | Tipe | Deskripsi |
|-------------|------|-----------|
| `films` | Array | Data film aktif (dari API atau fallback) |
| `loading` | Boolean | Status loading |
| `error` | String/null | Pesan error jika API gagal |
| `refreshFilms` | Function | Trigger re-fetch dari API |
| `createFilm` | Function | POST film baru → prepend ke state |
| `editFilm` | Function | PUT update film → replace di state |
| `removeFilm` | Function | DELETE film → filter dari state |

### `useWatchlist()`
Mengelola daftar watchlist pengguna via MockAPI (`/watchlist`).

```js
const { daftarSaya, loading, error, toggleWatchlist, isInWatchlist, hapusDariWatchlist } = useWatchlist();
```

| Return Value | Tipe | Deskripsi |
|-------------|------|-----------|
| `daftarSaya` | Array | Data watchlist pengguna |
| `toggleWatchlist` | Function | Tambah/hapus film (toggle) |
| `isInWatchlist` | Function | Cek apakah film ada di watchlist (boolean) |
| `hapusDariWatchlist` | Function | Hapus langsung tanpa toggle |

### `useMelanjutkanTonton(dataDefault)`
Mengelola riwayat "Melanjutkan Tonton" via localStorage.

```js
const { listTonton, handlePlayFilm } = useMelanjutkanTonton(dataDefault);
```

| Return Value | Tipe | Deskripsi |
|-------------|------|-----------|
| `listTonton` | Array | Film yang sedang ditonton (urutan terbaru) |
| `handlePlayFilm` | Function | Tambah/pindahkan film ke posisi pertama |

---

## 💾 Data Layer (Mock Data Statis)

### `data-film-dashboard.jsx` (6 export)

| Export | Items | Dipakai di | Tipe Card |
|--------|-------|------------|-----------|
| `dataFilm` | 4 | Dashboard (Melanjutkan Tonton) | CardLandscape |
| `dataTopRating` | 7 | Dashboard (Top Rating) | CardPortrait |
| `dataTrending` | 7 | Dashboard (Trending) | CardPortrait |
| `dataRilisBaru` | 7 | Dashboard (Rilis Baru) | CardPortrait |
| `datadaftarSaya` | 12 | *(tidak dipakai)* | — |
| `pageProfil` | 6 | Profil (bawah) | CardPortrait |

### `data-film-series.jsx` (7 export)

| Export | Items | Dipakai di | Tipe Card |
|--------|-------|------------|-----------|
| `dataSeriesLanjut` | 4 | Film & Series (Melanjutkan Tonton) | CardLandscape |
| `dataSeriesPersembahan` | 7 | Film & Series (Persembahan Chill) | CardPortrait |
| `dataTopRatingSeries` | 7 | Film & Series (Top Rating) | CardPortrait |
| `dataSeriesTrending` | 7 | Film & Series (Trending) | CardPortrait |
| `dataSeriesRilisBaru` | 7 | Film & Series (Rilis Baru) | CardPortrait |
| `popUpFilm` | 3 | DetailFilm (Rekomendasi Serupa) | Grid card |

---

## 🗄️ Penyimpanan Lokal (localStorage)

| Key | Tipe | Kegunaan | Dikelola Oleh |
|-----|------|----------|---------------|
| `melanjutkanTonton` | Array (JSON) | Riwayat film yang sedang ditonton | `useMelanjutkanTonton` hook |
| `profil_nama` | String | Nama pengguna (default: "Willem") | `menuProfil.jsx` |
| `profil_password` | String | Kata sandi pengguna | `menuProfil.jsx` |
| `profil_foto` | String (base64) | Foto profil (Canvas compressed) | `menuProfil.jsx` |
| `status_premium` | String | Status langganan (`"aktif"` / null) | `pembayaran.jsx` |
| `auth_token` | String | Token autentikasi (untuk interceptor) | `axiosInstance.js` |

---

## 📊 Statistik Proyek

| Metrik | Jumlah |
|--------|--------|
| Total Halaman | 10 halaman |
| Total Komponen Reusable | 9 komponen (+ SectionSlider internal) |
| Total Custom Hooks | 3 hooks |
| Total Service Functions | 11 fungsi API (film: 5, watchlist: 3, user: 3) |
| Total Utility Helpers | 1 file (`getImageMapping.js`) |
| Total File JSX | 21 file |
| Total File CSS | 18 file |
| Total File JS | 7 file (hooks + services + utils) |
| Total Routes | 10 routes |
| Total localStorage Keys | 6 keys |
| Genre Tersedia | 14 genre |
| Data Film Statis | ~68 entri film/series |

---

## 📖 Dokumentasi Lanjutan

Untuk dokumentasi lengkap tentang arsitektur, alur data detail, spesifikasi komponen, dan inventaris aset, lihat file:

📄 **[FEATURES.md](./FEATURES.md)** — Dokumentasi Fitur & Arsitektur Lengkap

---

## 📝 Lisensi

Proyek ini dibuat untuk keperluan pembelajaran (**Mission Advanced Front End 1**).  
© 2023 Chill App. All Rights Reserved.
