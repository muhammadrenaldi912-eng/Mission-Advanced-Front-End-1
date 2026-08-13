# 📋 FEATURES.md — Dokumentasi Fitur & Arsitektur Chill App

> **Catatan**: Dokumen ini dibuat agar developer lain atau AI bisa langsung memahami
> struktur proyek, alur data, dan fitur CRUD tanpa harus membaca seluruh kode.
>
> **Terakhir diperbarui: 13 Agustus 2026** — *diperbarui berdasarkan analisis menyeluruh seluruh file.*

---

## 1. Gambaran Umum Proyek

**Chill App** adalah aplikasi streaming video (mirip Netflix/Disney+) yang dibangun
menggunakan **React + Vite**. Aplikasi ini memiliki fitur-fitur berikut:

- Login & Register (dengan validasi dan toggle password visibility)
- Dashboard (Beranda) dengan hero banner & slider film/series carousel
- Halaman Film & Series terpisah (dengan slider standar + panah smooth transition)
- Detail Film / Detail Series (modal popup dengan hero landscape otomatis)
- Daftar Saya (Watchlist) — simpan film favorit (localStorage)
- Melanjutkan Tonton — riwayat film yang sedang ditonton (localStorage)
- Filter Genre — saring film/series berdasarkan genre (dropdown 2 kolom, **URL Query Params**)
- Profil Pengguna — ubah nama, foto (**HTML5 Canvas compression**, maks 5MB), password
- Halaman Premium — paket langganan (Individual, Berdua, Keluarga)
- Halaman Pembayaran — 2-step flow (pilih metode → konfirmasi & countdown timer)
- Video Player — custom player lengkap (play/pause, rewind, skip, speed, subtitle, volume, fullscreen, episode list)
- Premium Popup — modal ajakan upgrade ke premium
- Navbar — navigasi responsif dengan dropdown profil & avatar dinamis
- Footer — genre grid & bantuan (accordion mobile)

---

## 2. Tech Stack

| Teknologi         | Versi    | Kegunaan                      |
|-------------------|----------|-------------------------------|
| React             | ^19.2.7  | Library UI (komponen)         |
| React DOM         | ^19.2.7  | Render ke browser             |
| React Router DOM  | ^7.18.1  | Navigasi antar halaman (SPA)  |
| Vite              | ^8.1.1   | Build tool & dev server       |
| Axios             | ^1.19.0  | HTTP Client untuk API         |
| Font Awesome      | 6.4.0    | Icon library (CDN)            |

---

## 3. Arsitektur Folder

```
project-root/
├── .env                           # Environment variable (VITE_API_URL)
├── index.html                     # Entry HTML + Font Awesome CDN
├── package.json                   # Dependencies & scripts
├── vite.config.js                 # Konfigurasi Vite
├── FEATURES.md                    # Dokumentasi ini
├── README.md                      # Panduan proyek
├── public/
│   ├── favicon.svg                # Favicon aplikasi
│   └── icons.svg                  # Koleksi ikon SVG
│
└── src/
    ├── main.jsx                   # Entry point + Router setup (BrowserRouter)
    │
    ├── assets/                    # Gambar, ikon SVG, dan media statis
    │   ├── hero.png               # Hero image utama
    │   ├── react.svg              # Logo React
    │   ├── vite.svg               # Logo Vite
    │   ├── Lanscape-foto/         # 31 foto landscape untuk CardLandscape
    │   ├── icon-dashboard/        # Ikon untuk dashboard (icon-profile.png)
    │   ├── img-dasboar-film/      # Gambar poster film & series (portrait + landscape)
    │   ├── img-foto-login-reg/    # Gambar untuk halaman login/register (logo-google.png)
    │   ├── svg-global/            # 20+ Ikon SVG global (panah, speaker, star, logo, eye, dll)
    │   └── svg-vidio-player/      # 9 Ikon SVG khusus video player
    │
    ├── component/                 # Komponen UI Reusable (8 JSX + 8 CSS = 16 file)
    │   ├── CardPortrait.jsx       # Kartu film vertikal (poster portrait)
    │   ├── CardPortrait.css
    │   ├── CardLandscape.jsx      # Kartu film horizontal (landscape + rating)
    │   ├── CardLandscape.css
    │   ├── DetailFilm.jsx         # Modal popup detail film
    │   ├── DetailFilm.css
    │   ├── DetailSeries.jsx       # Modal popup detail series + daftar episode
    │   ├── DetailSeries.css
    │   ├── GenreDropdown.jsx      # Dropdown filter genre (2 kolom, 14 genre)
    │   ├── GenreDropdown.css
    │   ├── PremiumPopup.jsx       # Popup ajakan berlangganan premium
    │   ├── PremiumPopup.css
    │   ├── navbar.jsx             # Navigasi atas (logo, menu, profil dropdown)
    │   ├── navbar.css
    │   ├── Toast.jsx              # Komponen toast notification global
    │   ├── Toast.css
    │   ├── footer.jsx             # Footer (genre grid, bantuan, copyright)
    │   └── footer.css
    │
    ├── hooks/                     # Custom React Hooks (3 file)
    │   ├── useFilms.js            # Fetch data film dari API + fallback lokal + CRUD
    │   ├── useWatchlist.js        # CRUD Daftar Saya via MockAPI (GET/POST/DELETE)
    │   └── useMelanjutkanTonton.js# Melanjutkan Tonton + landscape image mapping
    │
    ├── utils/                     # Helper utilities
    │   └── getImageMapping.js     # Mapping judul film → gambar landscape
    │
    ├── services/                  # Layer service (koneksi API)
    │   └── api/
    │       ├── axiosInstance.js    # Konfigurasi Axios (base URL, interceptors, timeout)
    │       ├── filmService.js     # Fungsi CRUD film: GET, GET by ID, POST, PUT, DELETE
    │       ├── watchlistService.js # Fungsi CRUD watchlist: GET, POST, DELETE
    │       └── userService.js     # Fungsi user: GET, PUT (premium + profil)
    │
    └── pages/                     # Halaman-halaman utama (11 subdirektori + 1 CSS)
        ├── global.css             # CSS global (saat ini kosong)
        ├── login/                 # Halaman Login
        │   ├── login-page.jsx
        │   └── login.css
        ├── register/              # Halaman Register
        │   ├── register.jsx
        │   └── register.css
        ├── dashboard/             # Halaman Beranda (Dashboard)
        │   ├── dashboard.jsx
        │   └── dashboard.css
        ├── film/                  # Halaman Film
        │   └── film.jsx           # (menggunakan dashboard.css)
        ├── series/                # Halaman Series
        │   └── series.jsx         # (menggunakan dashboard.css)
        ├── daftar-saya/           # Halaman Daftar Saya (Watchlist)
        │   ├── daftar-saya.jsx
        │   └── daftar-saya.css
        ├── menu-profil/           # Halaman Profil Pengguna
        │   ├── menuProfil.jsx
        │   └── menuProfil.css
        ├── menu-premium/          # Halaman Paket Premium
        │   ├── menuPremium.jsx
        │   └── menuPremium.css
        ├── menu-Pembayaran/       # Halaman Pembayaran (2-step)
        │   ├── pembayaran.jsx
        │   └── pembayaran.css
        ├── video-player/          # Halaman Video Player
        │   ├── VideoPlayer.jsx
        │   └── VideoPlayer.css
        └── data-film/             # Data statis film & series (mock data)
            ├── data-film-dashboard.jsx  # 6 export: dataFilm, dataTopRating, dataTrending, dataRilisBaru, datadaftarSaya, pageProfil
            └── data-film-series.jsx     # 7 export: dataSeriesLanjut, dataSeriesPersembahan, dataTopRatingSeries, dataSeriesTrending, dataSeriesRilisBaru, popUpFilm
```

---

## 4. Alur Data (State Management)

### 4.1 Sumber Data

```
[MockAPI (VITE_API_URL/films)]
        ↓ (Axios GET)
[filmService.js → getFilms()]
        ↓
[Custom Hook useFilms(dataFallback)]
        ↓ (jika API gagal → gunakan dataFallback lokal)
[Halaman (Dashboard / Film / Series)]
        ↓ (props)
[Komponen UI (CardPortrait / CardLandscape / DetailFilm / DetailSeries)]
```

```
[localStorage]
        ↓ ↑ (read/write)
[Custom Hook useWatchlist()]           → daftarSaya, toggleWatchlist, isInWatchlist, hapusDariWatchlist
[Custom Hook useMelanjutkanTonton()]   → listTonton, handlePlayFilm
```

### 4.2 Penyimpanan Data (localStorage)

| Key localStorage        | Tipe Data | Kegunaan                              |
|-------------------------|-----------|---------------------------------------|
| `daftarSaya`            | Array[]   | Menyimpan film di Watchlist pengguna  |
| `melanjutkanTonton`     | Array[]   | Menyimpan riwayat film yang ditonton  |
| `profil_nama`           | String    | Nama pengguna (default: "Willem")     |
| `profil_password`       | String    | Kata sandi pengguna (default: "12345678") |
| `profil_foto`           | String    | Foto profil (base64 terkompresi via Canvas, upload maks 5MB) |
| `status_premium`        | String    | Status langganan (`"aktif"` / null) — bypass PremiumPopup |
| `auth_token`            | String    | Token autentikasi (untuk interceptor) |

### 4.3 Alur State antar Komponen

```
┌─────────────────┐     props      ┌──────────────┐
│  Halaman (Film) │ ──────────────→│  CardPortrait │
│                 │                │              │
│  State:         │     callback   │  Props:      │
│  - daftarSaya   │←──────────────│  - gambar    │
│  - selectedGenre│                │  - judul     │
│  - listTonton   │                │  - rating    │
└─────────────────┘                │  - genre     │
        │                          │  - isInWatchlist │
        │ props                    │  - onToggleWatchlist │
        ↓                          │  - onPlayClick │
┌─────────────────┐                │  - onOpenModal │
│  DetailFilm     │                └──────────────┘
│  (Modal Popup)  │
└─────────────────┘
```

### 4.4 Event-Based Communication

```
┌──────────────┐    window.dispatchEvent("avatarBerubah")    ┌──────────┐
│  MenuProfil  │ ───────────────────────────────────────────→│  Navbar  │
│  (ubah foto) │                                             │ (update  │
│              │    window.addEventListener("avatarBerubah") │  avatar) │
└──────────────┘                                             └──────────┘
```

> **Catatan:** Navbar mendengarkan custom event `avatarBerubah` untuk sinkronisasi foto profil secara real-time tanpa refresh halaman.

---

## 5. Daftar Fitur CRUD

### 5.1 Watchlist / Daftar Saya (`useWatchlist`)

| Operasi | Fungsi | Penjelasan |
|---------|--------|------------|
| **GET** (Read) | `useWatchlist()` → `daftarSaya` | Baca data dari `localStorage.getItem("daftarSaya")` saat inisialisasi |
| **ADD** (Create) | `toggleWatchlist(film)` | Tambah film ke array jika belum ada (perbandingan case-insensitive) |
| **DELETE** | `toggleWatchlist(film)` | Hapus film dari array jika sudah ada (toggle) |
| **DELETE** (Direct) | `hapusDariWatchlist(film)` | Hapus film langsung tanpa toggle (dipakai di halaman Daftar Saya) |
| **CHECK** | `isInWatchlist(judul)` | Cek apakah film ada di watchlist (return boolean) |
| **SYNC** | `useEffect` + `setItem` | Sinkronkan state ke localStorage otomatis setiap perubahan |

### 5.2 Melanjutkan Tonton (`useMelanjutkanTonton`)

| Operasi | Fungsi | Penjelasan |
|---------|--------|------------|
| **GET** (Read) | `useMelanjutkanTonton(dataDefault)` → `listTonton` | Baca data dari `localStorage.getItem("melanjutkanTonton")` |
| **ADD** (Create) | `handlePlayFilm(film)` | Tambah film baru ke index 0 (paling depan) |
| **UPDATE** | `handlePlayFilm(film)` | Jika sudah ada, splice & pindahkan ke index 0 |
| **SYNC** | `useEffect` + `setItem` | Sinkronkan state ke localStorage otomatis |

### 5.3 Film API (`useFilms`)

| Operasi | Fungsi | Penjelasan |
|---------|--------|------------|
| **GET** (Read All) | `useFilms(fallback)` → `films` | Fetch dari MockAPI, fallback ke data lokal |
| **GET** (Refresh) | `refreshFilms()` | Re-fetch data dari API |
| **CREATE** | `createFilm(newData)` | POST ke `/films`, tambah ke state |
| **UPDATE** | `editFilm(id, data)` | PUT ke `/films/:id`, update state |
| **DELETE** | `removeFilm(id)` | DELETE ke `/films/:id`, filter dari state |

### 5.4 Filter Genre

| Operasi | Fungsi | Penjelasan |
|---------|--------|------------|
| **FILTER** | `filterByGenre(list)` | Filter array film: support Array genre (`.some()`) + String genre (`.includes()`) |
| **URL PARAMS** | `useSearchParams` | State genre disimpan di URL: `?genre=NamaGenre` (react-router-dom) |
| **RESET** | `handleSelectGenre("Semua")` | Hapus query param, tampilkan semua film |

### 5.5 Profil Pengguna

| Operasi | Fungsi | Penjelasan |
|---------|--------|------------|
| **GET** (Read) | `useState(() => localStorage.getItem(...))` | Baca data profil saat mount (nama, password, foto) |
| **UPDATE** | `handleSimpan()` | Simpan nama, password, foto ke localStorage |
| **UPLOAD** | `handleGantiFoto(e)` | Upload foto → Canvas compression (maks 800px, JPEG 0.6) → base64 → localStorage (maks 5MB) |
| **EVENT** | `window.dispatchEvent("avatarBerubah")` | Notifikasi Navbar untuk update avatar |

### 5.6 Pembayaran / Premium

| Operasi | Fungsi | Penjelasan |
|---------|--------|------------|
| **ACTIVATE** | `handleCekStatusSukses()` | Set `localStorage.setItem("status_premium", "aktif")` |
| **COPY** | `handleCopy()` | Copy kode pembayaran ke clipboard via `navigator.clipboard` |
| **COUNTDOWN** | `useEffect` + `setInterval` | Timer 15 menit (900 detik) untuk batas waktu pembayaran |

---

## 6. Routing (Navigasi)

Didefinisikan di `src/main.jsx` menggunakan `BrowserRouter` + `Routes`:

| Path             | Komponen        | File JSX                        | Deskripsi                   |
|------------------|-----------------|----------------------------------|-----------------------------|
| `/`              | `Login`         | `login/login-page.jsx`          | Halaman login (entry point) |
| `/register`      | `Register`      | `register/register.jsx`         | Halaman registrasi          |
| `/dashboard`     | `Dashboard`     | `dashboard/dashboard.jsx`       | Beranda utama               |
| `/film`          | `Film`          | `film/film.jsx`                 | Halaman daftar film         |
| `/series`        | `Series`        | `series/series.jsx`             | Halaman daftar series       |
| `/daftar-saya`   | `DaftarSaya`    | `daftar-saya/daftar-saya.jsx`   | Halaman watchlist           |
| `/menuProfile`   | `MenuProfil`    | `menu-profil/menuProfil.jsx`    | Halaman profil pengguna     |
| `/menuPremium`   | `MenuPremium`   | `menu-premium/menuPremium.jsx`  | Halaman paket premium       |
| `/pembayaran`    | `Pembayaran`    | `menu-Pembayaran/pembayaran.jsx`| Halaman pembayaran          |
| `/video-player`  | `VideoPlayer`   | `video-player/VideoPlayer.jsx`  | Halaman pemutar video       |

---

## 7. Komponen Reusable

### 7.1 CardPortrait (`component/CardPortrait.jsx`)
- **Dipakai di**: Dashboard, Film, Series, Daftar Saya, Profil
- **Props**: `gambar`, `judul`, `genre`, `epesodebaru`, `top10`, `premium`, `isInWatchlist`, `onToggleWatchlist`, `onOpenModal`, `onPlayClick`
- **Fitur**:
  - Hover popup dengan delay **600ms** (`setTimeout`)
  - **Boundary Constraint (Clamping)**: Estimasi posisi popup 320px — jika menembus tepi kiri/kanan viewport, diposisikan 10px dari tepi (fixed position)
  - **UX Delay**: `onMouseLeave` 200ms delay agar popup tidak langsung hilang
  - **Mobile Responsif**: Deteksi `window.innerWidth <= 768` — ganti hover ke `onClick` toggle
  - **stopPropagation**: Semua tombol popup (Play, Watchlist, Panah Bawah) mencegah event bocor
  - Label dinamis: Premium, Episode Baru, Top 10
  - Genre deterministik (seed dari `judul.length + judul.charCodeAt(0)`) — stabil antar render via `useMemo`
  - Tombol: Play (▶), Watchlist toggle (✓/✕), Selengkapnya (panah bawah)
  - `loading="lazy"` pada semua tag `<img>`

### 7.2 CardLandscape (`component/CardLandscape.jsx`)
- **Dipakai di**: Dashboard, Film, Series (baris "Melanjutkan Tonton")
- **Props**: `gambar`, `judul`, `rating`, `genre`, `epesodebaru`, `top10`, `premium`, `isInWatchlist`, `onToggleWatchlist`, `onOpenModal`, `onPlayClick`
- **Fitur**:
  - Hover popup (sama seperti CardPortrait)
  - Info: judul + rating (★ icon) + episode label
  - Progress bar durasi (hardcoded "1j 50m")
  - Genre deterministik via `useMemo`
  - `loading="lazy"` pada semua tag `<img>`

### 7.3 DetailFilm (`component/DetailFilm.jsx`)
- **Dipakai di**: Dashboard, Film, Daftar Saya, Profil
- **Props**: `isOpen`, `onClose`, `filmData`, `onPlayClick`, `isInWatchlist`, `onToggleWatchlist`
- **Fitur**:
  - Modal overlay (klik luar = tutup)
  - Hero image otomatis: menggunakan `getLandscapeImage()` helper — fallback ke portrait
  - Tombol: Mulai, Watchlist toggle, Volume toggle
  - Info: tahun, durasi, rating umur, synopsis
  - Cast, Genre (support Array: `genre.join(' • ')`), Pembuat Film
  - Rekomendasi Serupa (dari `popUpFilm` data statis)

### 7.4 DetailSeries (`component/DetailSeries.jsx`)
- **Dipakai di**: Series
- **Props**: `isOpen`, `onClose`, `filmData`, `isInWatchlist`, `onToggleWatchlist`
- **Fitur**:
  - Modal overlay dengan hero gradient
  - 5 episode statis dengan thumbnail individual (Pilot, Biscuits, Trent Crimm, For The Children, Tan Lines)
  - Progress bar per episode (75%, 40%, 90%, 20%, 0%)
  - Navigasi ke `/video-player` saat klik "Mulai"

### 7.5 GenreDropdown (`component/GenreDropdown.jsx`)
- **Dipakai di**: Film, Series
- **Props**: `selectedGenre`, `onSelectGenre`
- **Fitur**:
  - 14 genre dalam 2 kolom: Semua, Aksi, Anime, Drama, Fantasi, Horor, Kriminal | KDrama, Komedi, Misteri, Petualangan, Romantis, Sci-Fi, Thriller
  - Highlight genre aktif (bold + biru `#3b82f6`)
  - Tutup otomatis setelah pilih genre

### 7.6 PremiumPopup (`component/PremiumPopup.jsx`)
- **Dipakai di**: Dashboard, Film, Daftar Saya, Profil, VideoPlayer
- **Props**: `isOpen`, `onClose`
- **Fitur**:
  - 6 keuntungan premium dengan ikon SVG
  - Tombol CTA → navigasi ke `/menuPremium`

### 7.7 Navbar (`component/navbar.jsx`)
- **Dipakai di**: Semua halaman kecuali Login, Register, VideoPlayer
- **Props**: `menuAktif` (string: `""`, `"series"`, `"film"`, `"daftarsaya"`, `"profil"`, `"premium"`)
- **Fitur**:
  - Logo klik → `/dashboard`
  - Menu: Series, Film, Daftar Saya (highlight berdasarkan `menuAktif`)
  - Profile dropdown: avatar dinamis, Profil Saya, Ubah Premium, Keluar
  - Custom event listener `avatarBerubah` untuk sinkronisasi foto
  - Fallback avatar jika `profil_foto` kosong/error

### 7.8 Footer (`component/footer.jsx`)
- **Dipakai di**: Semua halaman kecuali Login, Register, VideoPlayer
- **Fitur**:
  - Logo + copyright "©2023 Chill All Rights Reserved"
  - Genre grid (4 kolom × 16 genre)
  - Bantuan: FAQ, Kontak Kami, Privasi, Syarat & Ketentuan
  - Accordion mobile (toggle open/close via `useState`)

### 7.9 SectionSlider (Sub-komponen di `film.jsx` & `series.jsx`)
- **Dipakai di**: Film, Series (internal sub-component)
- **Props**: `title`, `data`, `isLandscape`, `onOpenModal`, `onPlayClick`, `isFilmInWatchlist`, `onToggleWatchlist`
- **Fitur**:
  - **Data asli** (tanpa duplikasi — menghindari React duplicate key warning)
  - Panah slider kiri/kanan dengan **smooth transition** (`opacity` 0→1, `pointerEvents`, transisi 0.3s)
  - Toleransi 5px untuk deteksi scroll edge (browser decimal rounding)
  - Support CardPortrait (portrait) & CardLandscape (landscape)
  - Scrollbar otomatis (`overflowX: "auto"`) + `onScroll` handler

---

## 8. Detail Halaman

### 8.1 Login (`pages/login/login-page.jsx`)
- Form: Username + Password (toggle visibility via eye icon)
- Validasi: `console.log` data + `alert` sukses → navigate `/dashboard`
- Link: "Daftar" → `/register`, "Lupa kata sandi?"
- Login dengan Google (UI only)

### 8.2 Register (`pages/register/register.jsx`)
- Form: Username + Password + Konfirmasi Password
- Validasi: cek `password === confirmPassword`
- Toggle visibility per field (password & konfirmasi terpisah)
- Link: "Masuk" → `/`
- Register dengan Google (UI only)

### 8.3 Dashboard (`pages/dashboard/dashboard.jsx`)
- **Hero Banner**: "Duty After School" (full-width image + deskripsi)
- **4 Slider Carousel**:
  1. Melanjutkan Tonton Film (CardLandscape)
  2. Top Rating Film dan Series Hari ini (CardPortrait — data dari **MockAPI** via `useFilms`)
  3. Film Trending (CardPortrait)
  4. Rilis Baru (CardPortrait)
- Slider navigasi: tombol panah kiri/kanan (`scrollLeft ± 500px`)
- Modal: DetailFilm + PremiumPopup

### 8.4 Film (`pages/film/film.jsx`)
- **Hero Banner**: "Avatar The Way of Water"
- **GenreDropdown** filter di atas hero (normal flow, tanpa sticky)
- **5 Slider Carousel** (menggunakan `SectionSlider` dengan data asli + panah smooth transition):
  1. Melanjutkan Tonton Film (CardLandscape)
  2. Film Persembahan Chill (CardPortrait)
  3. Top Rating Film Hari ini (CardPortrait)
  4. Film Trending (CardPortrait)
  5. Rilis Baru (CardPortrait)
- Filter genre via **URL Query Params** (`useSearchParams`): `?genre=NamaGenre`
- Genre data: **Array 3 string** per film — filter menggunakan `.some()`
- **Premium bypass**: jika `status_premium === "aktif"`, skip PremiumPopup
- Modal: DetailFilm (hero landscape otomatis via `getLandscapeImage`) + PremiumPopup

### 8.5 Series (`pages/series/series.jsx`)
- **Hero Banner**: "Happiness"
- **GenreDropdown** filter di atas hero (normal flow, tanpa sticky)
- **5 Slider Carousel** (SectionSlider data asli + panah smooth transition):
  1. Melanjutkan Tonton Series (CardLandscape)
  2. Series Persembahan Chill (CardPortrait)
  3. Top Rating Series Hari ini (CardPortrait)
  4. Series Trending (CardPortrait)
  5. Rilis Baru (CardPortrait)
- Filter genre via **URL Query Params** (`useSearchParams`): `?genre=NamaGenre`
- Genre data: **Array 3 string** per film — support `.some()` + `.includes()` fallback
- Modal: **DetailSeries** (hero landscape otomatis via `getLandscapeImage`)
- Klik "Main" → navigasi `/video-player` (bukan PremiumPopup)

### 8.6 Daftar Saya (`pages/daftar-saya/daftar-saya.jsx`)
- Grid layout (bukan slider)
- Empty state: pesan "Belum ada film di Daftar Saya"
- Hapus langsung via `hapusDariWatchlist` (bukan toggle)
- Modal: DetailFilm + PremiumPopup

### 8.7 Profil (`pages/menu-profil/menuProfil.jsx`)
- **2-column layout**: Profil (kiri) + Status Langganan (kanan)
- Edit: Nama (text input), Email (**read-only**), Kata Sandi
- Upload foto profil (**HTML5 Canvas compression**: maks 800px, JPEG 0.6, upload maks **5MB**)
- **Premium bypass**: jika `status_premium === "aktif"`, klik Play langsung ke `/video-player`
- Status Premium:
  - ✅ Aktif: kartu "Akun Premium Individual ✨" + tanggal berakhir
  - ❌ Non-aktif: kartu warning + tombol "Mulai Berlangganan"
- Bagian bawah: "Daftar Saya" preview (6 film dari `pageProfil`)
- Link "Lihat Semua" → `/daftar-saya`

### 8.8 Premium (`pages/menu-premium/menuPremium.jsx`)
- **Bagian 1**: "Kenapa Harus Berlangganan?" — 6 keuntungan dengan ikon
- **Bagian 2**: "Pilih Paketmu" — 3 kartu pricing:
  | Paket      | Harga       | Akun    | Fitur                                  |
  |------------|-------------|---------|----------------------------------------|
  | Individual | Rp49.999/bln| 1 Akun  | No ads, 720p, Download                |
  | Berdua     | Rp79.999/bln| 2 Akun  | No ads, 1080p, Download               |
  | Keluarga   | Rp159.999/bln| 5-7 Akun| No ads, 4K, Download                  |
- Klik "Langganan" → `/pembayaran`

### 8.9 Pembayaran (`pages/menu-Pembayaran/pembayaran.jsx`)
- **Step 1**: Pilih metode + ringkasan transaksi
  - Metode: Kartu Debit/Kredit (Visa, Mastercard, Amex) atau BCA Virtual Account
  - Kode voucher input
  - Ringkasan: Paket Rp49.000 + Admin Rp3.000 = Total Rp52.000
- **Step 2**: Konfirmasi pembayaran
  - Countdown timer 15 menit (`HH:MM:SS`)
  - Kode pembayaran: `3820109XPW` (copy ke clipboard)
  - Tata cara pembayaran (5 langkah)
  - Klik "Bayar" → set `status_premium = "aktif"` → navigate `/menuProfile`

### 8.10 Video Player (`pages/video-player/VideoPlayer.jsx`)
- **Video source**: Big Buck Bunny (test video) dengan poster Ted Lasso
- **Kontrol lengkap**:
  - Play/Pause (center + bottom)
  - Rewind ±10 detik
  - Progress bar (klik untuk seek)
  - Volume slider + mute toggle
  - Kecepatan: 0.5x, 0.75x, 1x, 1.25x, 1.5x
  - Audio & Subtitle panel (Bahasa Inggris / Indonesia)
  - Episode list sidebar (4 episode)
  - Episode selanjutnya panel
  - Fullscreen toggle
- Auto-hide controls setelah 3 detik (saat playing)
- Tombol back (←) → `navigate(-1)`

---

## 9. Integrasi MockAPI & Layer Service

### 9.1 Konfigurasi Environment Variable (`.env`)

```
VITE_API_URL=https://6a7b10648c69b3eb4a17d744.mockapi.io/api/v1
```

> **Catatan:** Prefix `VITE_` wajib digunakan agar variabel dapat diakses di sisi client melalui `import.meta.env.VITE_API_URL`.

### 9.2 Schema Resource Data (`/films`)

| Field Name   | Tipe / Generator Faker.js | Kegunaan di Aplikasi |
|:-------------|:--------------------------|:---------------------|
| `id`         | `Object ID`               | ID unik penanda setiap film/series |
| `judul`      | `lorem.words`             | Judul film / series |
| `gambar`     | `image.avatar` / `image.url` | URL gambar poster / thumbnail |
| `genre`      | `lorem.word` / Array    | Kategori genre — **Array 3 string** (contoh: `["Aksi", "Komedi", "Drama"]`) |
| `rating`     | `lorem.word` / `number`   | Nilai rating film (contoh: `"4.5"`) |
| `deskripsi`  | `lorem.sentence`          | Sinopsis ringkas pada modal detail |
| `epesodebaru`| `datatype.boolean`        | Badge label *"Episode Baru"* (`true`/`false`) |
| `top10`      | `datatype.boolean`        | Badge label *"Top 10"* (`true`/`false`) |
| `premium`    | `datatype.boolean`        | Status akses konten Premium |
| `tahun`      | `lorem.word`              | Tahun rilis film/series |
| `durasi`     | `lorem.word`              | Estimasi durasi (misal: `"2j 29m"`) |
| `ratingUmur` | `lorem.word`              | Kategori batas usia (misal: `"13+"`, `"18+"`) |

### 9.3 Endpoint & Operasi REST API (`filmService.js`)

| Metode HTTP | Endpoint     | Fungsi Service        | Keterangan |
|:------------|:-------------|:----------------------|:-----------|
| **GET**     | `/films`     | `getFilms()`          | Mengambil seluruh daftar film |
| **GET**     | `/films/:id` | `getFilmById(id)`     | Mengambil detail 1 film berdasarkan ID |
| **POST**    | `/films`     | `addFilm(payload)`    | Menambahkan entri film baru |
| **PUT**     | `/films/:id` | `updateFilm(id, data)`| Memperbarui seluruh data film |
| **DELETE**  | `/films/:id` | `deleteFilm(id)`      | Menghapus data film berdasarkan ID |

### 9.4 Axios Instance & Interceptors (`axiosInstance.js`)

Konfigurasi terpusat:
- **Base URL**: Dari `import.meta.env.VITE_API_URL` (fallback hardcoded)
- **Timeout**: 10.000ms (10 detik)
- **Headers**: `Content-Type: application/json`

Interceptors:
1. **Request Interceptor**:
   - Auto-inject `Authorization: Bearer <token>` dari `localStorage.getItem("auth_token")`
   - Console log request `📤 [API Request] METHOD -> URL`
2. **Response Interceptor**:
   - Console log response `📥 [API Response] Status: XXX`
   - Handle error:
     - `401` → hapus token, warn "Token tidak valid"
     - `404` → error "Data tidak ditemukan"
     - `500+` → error "Kendala pada server"
     - Network error → "Masalah Jaringan"

### 9.5 Custom Hook: `useFilms` (Reactivity & Fallback Mechanism)

```
┌──────────────────────────┐
│  Komponen (Dashboard/etc)│
└────────────┬─────────────┘
             │ memanggil useFilms(dataFallback)
             ▼
┌──────────────────────────┐
│     Custom Hook useFilms │
└────────────┬─────────────┘
             │ mencoba request ke Axios
             ▼
       [ MockAPI Aktif? ]
       ├── Ya  ──► Simpan respon API ke state films
       └── Tidak ► Tangkap error, gunakan dataFallback lokal, set state error
```

**State yang dikelola:**
- `films`: Array data film aktif (dari API atau lokal)
- `loading`: Boolean status loading
- `error`: Pesan kesalahan jika API gagal
- `refreshFilms`: Fungsi pemicu re-fetch
- `createFilm`: POST film baru → prepend ke state
- `editFilm`: PUT update film → replace di state
- `removeFilm`: DELETE film → filter dari state

**Anti-pattern Prevention:**
- `mounted` flag untuk mencegah state update pada unmounted component
- `await Promise.resolve()` untuk menghindari cascading render warning

---

## 10. Data Layer (Mock Data Statis)

### 10.1 `data-film-dashboard.jsx` (6 export)

| Export           | Jumlah Item | Dipakai di           | Tipe Card     |
|------------------|-------------|----------------------|---------------|
| `dataFilm`       | 4           | Dashboard (Lanjut)   | CardLandscape |
| `dataTopRating`  | 7           | Dashboard (Top)      | CardPortrait  |
| `dataTrending`   | 7           | Dashboard (Trending) | CardPortrait  |
| `dataRilisBaru`  | 7           | Dashboard (Rilis)    | CardPortrait  |
| `datadaftarSaya` | 12          | *(tidak dipakai)*    | —             |
| `pageProfil`     | 6           | Profil (bawah)       | CardPortrait  |

### 10.2 `data-film-series.jsx` (7 export)

| Export                 | Jumlah Item | Dipakai di                | Tipe Card     |
|------------------------|-------------|---------------------------|---------------|
| `dataSeriesLanjut`     | 4           | Film & Series (Lanjut)    | CardLandscape |
| `dataSeriesPersembahan`| 7           | Film & Series (Persembahan)| CardPortrait |
| `dataTopRatingSeries`  | 7           | Film & Series (Top)       | CardPortrait  |
| `dataSeriesTrending`   | 7           | Film & Series (Trending)  | CardPortrait  |
| `dataSeriesRilisBaru`  | 7           | Film & Series (Rilis)     | CardPortrait  |
| `popUpFilm`            | 3           | DetailFilm (Rekomendasi)  | Grid card     |

---

## 11. Inventaris File CSS

| File CSS              | Lokasi                         | Target Komponen/Halaman              |
|-----------------------|--------------------------------|--------------------------------------|
| `global.css`          | `pages/`                       | Style global *(saat ini kosong)*     |
| `login.css`           | `pages/login/`                 | Halaman Login                        |
| `register.css`        | `pages/register/`              | Halaman Register                     |
| `dashboard.css`       | `pages/dashboard/`             | Dashboard, Film, Series (shared)     |
| `daftar-saya.css`     | `pages/daftar-saya/`           | Halaman Daftar Saya                  |
| `menuProfil.css`      | `pages/menu-profil/`           | Halaman Profil                       |
| `menuPremium.css`     | `pages/menu-premium/`          | Halaman Premium                      |
| `pembayaran.css`      | `pages/menu-Pembayaran/`       | Halaman Pembayaran                   |
| `VideoPlayer.css`     | `pages/video-player/`          | Halaman Video Player                 |
| `CardPortrait.css`    | `component/`                   | Komponen CardPortrait                |
| `CardLandscape.css`   | `component/`                   | Komponen CardLandscape               |
| `DetailFilm.css`      | `component/`                   | Komponen DetailFilm                  |
| `DetailSeries.css`    | `component/`                   | Komponen DetailSeries                |
| `GenreDropdown.css`   | `component/`                   | Komponen GenreDropdown               |
| `PremiumPopup.css`    | `component/`                   | Komponen PremiumPopup                |
| `navbar.css`          | `component/`                   | Komponen Navbar                      |
| `footer.css`          | `component/`                   | Komponen Footer                      |

> **Catatan**: `film.jsx` dan `series.jsx` tidak memiliki CSS sendiri — keduanya mengimpor `dashboard.css`.

---

## 12. Inventaris Aset

### 12.1 `assets/svg-global/` (Ikon SVG Global)

Ikon yang digunakan lintas komponen dan halaman:
- Navigasi: `panah-bawah.svg`, `panah-kanan-carousel.svg`, `panah-kiri-carousel.svg`, `arrow-up.svg`, `arrow-down.svg`
- Audio: `speaker-aktive.svg`, `speaker-nonaktive.svg`
- UI: `star-icon.svg`, `icon-selengkapnya.svg`, `logo-child.svg`, `eye-open.svg`, `eye-closed.svg`
- Profil: `profil-icon.svg`, `logout-icon.svg`, `icon-file.svg`, `Warning-icon.svg`
- Premium: `icon-download.svg`, `icon-ads.svg`, `icon-film.svg`, `icon-4k.svg`, `icon-responsive.svg`, `icon-chat.svg`
- Pembayaran: `icon-visa.svg`, `icon-mastercard.svg`, `icon-american-express.svg`, `icon-salin.svg`

### 12.2 `assets/svg-vidio-player/` (Ikon Video Player)

9 ikon khusus: `icon-chat.svg`, `icon-fullscreen.svg`, `icon-menu-list.svg`, `icon-pause.svg`, `icon-rewind-back-10s.svg`, `icon-rewind-up-10s.svg`, `icon-skip-forward.svg`, `icon-speedometer.svg`, `icon-volume.svg`

### 12.3 `assets/Lanscape-foto/` (Gambar Landscape)

31 gambar poster landscape untuk CardLandscape dan referensi visual.

### 12.4 `assets/img-dasboar-film/` (Gambar Poster Film)

Gambar poster portrait dan landscape untuk semua film/series yang ditampilkan di aplikasi.

---

## 13. Standar Komentar Kode

| Aturan | Penjelasan |
|--------|------------|
| **Bahasa Indonesia** | Semua komentar ditulis dalam Bahasa Indonesia agar konsisten |
| **Hanya yang penting** | Komentar hanya diberikan jika kode tidak cukup jelas dengan sendirinya |
| **Tanpa dekorasi** | Tidak menggunakan garis pemisah (`// ====`) atau emoji berlebihan |
| **Singkat & padat** | Maksimal 1-2 baris per komentar |

### File yang Telah Diberi Komentar

| Kategori | File |
|----------|------|
| **Halaman** | `dashboard.jsx`, `film.jsx`, `series.jsx`, `daftar-saya.jsx` |
| **Komponen** | `CardPortrait.jsx`, `CardLandscape.jsx`, `GenreDropdown.jsx`, `DetailFilm.jsx`, `DetailSeries.jsx` |
| **Hooks** | `useFilms.js`, `useWatchlist.js`, `useMelanjutkanTonton.js` |
| **Services** | `axiosInstance.js`, `filmService.js`, `watchlistService.js`, `userService.js` |
| **Utils** | `getImageMapping.js` |
| **Data** | `data-film-dashboard.jsx`, `data-film-series.jsx` |

---

## 14. Statistik Proyek

| Metrik | Jumlah |
|--------|--------|
| **Total Halaman** | 10 halaman |
| **Total Komponen Reusable** | 9 komponen (+ Toast + 1 SectionSlider internal) |
| **Total Custom Hooks** | 3 hooks |
| **Total Service Functions** | 8 fungsi API (film: 5, watchlist: 3, user: 3) |
| **Total Utility Helpers** | 1 file (getImageMapping.js) |
| **Total File JSX** | 21 file |
| **Total File CSS** | 18 file |
| **Total File JS** | 7 file (3 hooks + 3 services + 1 utils) |
| **Total Routes** | 10 routes |
| **Total localStorage Keys** | 8 keys |
| **Genre yang Tersedia** | 14 genre |
| **Data Film Statis** | ~68 entri film/series (7 per baris) |

---

*Dokumen ini terakhir diperbarui: 13 Agustus 2026*
