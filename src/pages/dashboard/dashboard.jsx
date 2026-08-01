import "./dashboard.css";
import { NavLink } from "react-router-dom";
import CardLandscape from "../../component/CardLandscape";
import { useState, useRef } from "react";
import CardPortrait from "../../component/CardPortrait";
import {
  dataFilm,
  dataTopRating,
  dataTrending,
  dataRilisBaru,
} from "../data-film/data-film-dashboard";
// Import Assets
import logoChild from "../../assets/svg-global/logo-child.svg";
import iconProfile from "../../assets/icon-dashboard/icon-profile.png";
import arrowUp from "../../assets/svg-global/arrow-up.svg";
import arrowDown from "../../assets/svg-global/arrow-down.svg";
import profilIcon from "../../assets/svg-global/profil-icon.svg";
import starIcon from "../../assets/svg-global/star-icon.svg";
import logoutIcon from "../../assets/svg-global/logout-icon.svg";
import topFilm from "../../assets/img-dasboar-film/D1-duty-after-school.png";
import iconS from "../../assets/svg-global/icon-selengkapnya.svg";
import speakerAtive from "../../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../../assets/svg-global/speaker-nonaktive.svg";
import IconPanahKanan from "../../assets/svg-global/panah-kanan-carousel.svg";
import IconPanahKiri from "../../assets/svg-global/panah-kiri-carousel.svg";

function Dashboard() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  // Sakelar untuk melacak kartu mana yang sedang terbuka (cuma 1 yang aktif)
  const [activeCard, setActiveCard] = useState(null);

  // 1. Siapkan 4 tuas untuk masing-masing deretan
  const sliderLanjut = useRef(null);
  const sliderRating = useRef(null);
  const sliderTrending = useRef(null);
  const sliderRilis = useRef(null);

  // ==========================================
  // FUNGSI GESER KIRI (SEAMLESS SEMPURNA)
  // ==========================================
  const geserKiri = (sliderRef) => {
    if (sliderRef.current) {
      const slider = sliderRef.current;

      // Hitung persis titik tengah dari total 2 set data
      const setengahScroll = slider.scrollWidth / 2;

      if (slider.scrollLeft <= 0) {
        // 1. Matikan animasi
        slider.style.scrollBehavior = "auto";

        // 2. Lompat ke titik tengah (karena gambarnya sama persis, ini tidak akan berkedip)
        slider.scrollLeft = setengahScroll;

        // 3. Beri jeda sejenak agar browser merender lompatan, lalu geser
        setTimeout(() => {
          slider.style.scrollBehavior = "smooth";
          slider.scrollLeft -= 500;
        }, 20);
      } else {
        slider.style.scrollBehavior = "smooth";
        slider.scrollLeft -= 500;
      }
    }
  };

  // ==========================================
  // FUNGSI GESER KANAN (SEAMLESS SEMPURNA)
  // ==========================================
  const geserKanan = (sliderRef) => {
    if (sliderRef.current) {
      const slider = sliderRef.current;

      const setengahScroll = slider.scrollWidth / 2;

      if (slider.scrollLeft >= setengahScroll) {
        slider.style.scrollBehavior = "auto";

        slider.scrollLeft = slider.scrollLeft - setengahScroll;

        setTimeout(() => {
          slider.style.scrollBehavior = "smooth";
          slider.scrollLeft += 500;
        }, 20);
      } else {
        slider.style.scrollBehavior = "smooth";
        slider.scrollLeft += 500;
      }
    }
  };

  return (
    <div className="dashboard-layout">
      <nav className="container-nav">
        <div className="nav-left">
          <img src={logoChild} className="logochild" alt="logo" />
          <div className="menu-nav">
            <span className="nav-link-text">Series</span>
            <span className="nav-link-text">Film</span>
            <span className="nav-link-text">Daftar Saya</span>
          </div>
        </div>

        <div className="profile-wrapper">
          <div
            className="profile-trigger"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <img src={iconProfile} className="icon-profile" alt="profile" />
            <img
              src={isProfileOpen ? arrowUp : arrowDown}
              className="arrow-icon"
              alt="arrow"
            />
          </div>

          {isProfileOpen && (
            <div className="dropdown-menu">
              <NavLink to="/menuProfile" className="menu-item active">
                <img src={profilIcon} alt="profil" className="menu-icon" />
                <span>Profil Saya</span>
              </NavLink>

              <NavLink to="/menuPremium" className="menu-item">
                <img src={starIcon} alt="premium" className="menu-icon" />
                <span>Ubah Premium</span>
              </NavLink>

              <NavLink to="/" className="menu-item">
                <img src={logoutIcon} alt="logout" className="menu-icon" />
                <span>Keluar</span>
              </NavLink>
            </div>
          )}
        </div>
      </nav>

      <div className="film-utama">
        <img src={topFilm} alt="top-film" className="top-film" />
        <div className="value-top">
          <h3>Duty After School</h3>
          <p>
            Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
            Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk
            siswa sekolah menengah. Mereka pun segera menjadi pejuang garis
            depan dalam perang.
          </p>
          <div className="wraper-top">
            <div className="container-top">
              <button className="play-top">Main</button>
              <button className="selengkapnya-top">
                <img src={iconS} />
                Selengkapnya
              </button>
              <span>18+</span>
            </div>
            {/* Tambahkan onClick dan ganti src gambarnya berdasarkan state isMuted */}
            <div
              className="speaker-aktive"
              onClick={() => setIsMuted(!isMuted)}
              style={{ cursor: "pointer" }}
            >
              <img
                src={isMuted ? nonAktiveSpeaker : speakerAtive}
                className="icon-speaker"
                alt="toggle-volume"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================== */}
      {/* BARIS 1: MELANJUTKAN TONTON FILM           */}
      {/* ========================================== */}
      <div
        className="container-deretan-film"
        style={{ marginTop: "40px", padding: "0 40px" }}
      >
        <h3 style={{ color: "white", marginBottom: "15px" }}>
          Melanjutkan Tonton Film
        </h3>
        <div style={{ position: "relative", width: "100%" }}>
          <button
            className="panah-slider panah-kiri"
            onClick={() => geserKiri(sliderLanjut)}
          >
            <img src={IconPanahKiri} alt="Kiri" />
          </button>
          <div
            ref={sliderLanjut}
            className="hilangkan-scrollbar"
            style={{
              display: "flex",
              gap: "24px",
              overflowX: "hidden",
              scrollBehavior: "smooth",
              paddingTop: "130px",
              paddingBottom: "140px",
              margin: "-110px 0",
            }}
          >
            {[...dataFilm, ...dataFilm].map((film, index) => (
              <div key={index} style={{ flex: "0 0 auto" }}>
                <CardLandscape
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating}
                  // Kita kirim pengontrol aktif ke komponen Card
                  isOpen={activeCard === index}
                  onToggle={() =>
                    setActiveCard(activeCard === index ? null : index)
                  }
                />
              </div>
            ))}
          </div>

          <button
            className="panah-slider panah-kanan"
            onClick={() => geserKanan(sliderLanjut)}
          >
            <img src={IconPanahKanan} alt="Kanan" />
          </button>
        </div>
      </div>

      {/* ========================================== */}
      {/* BARIS 2: TOP RATING FILM HARI INI          */}
      {/* ========================================== */}
      <div
        className="container-deretan-film"
        style={{ marginTop: "40px", padding: "0 40px" }}
      >
        <h3 style={{ color: "white", marginBottom: "15px" }}>
          Top Rating Film dan Series Hari ini
        </h3>
        <div style={{ position: "relative", width: "100%" }}>
          <button
            className="panah-slider panah-kiri"
            onClick={() => geserKiri(sliderRating)}
          >
            <img src={IconPanahKiri} alt="Kiri" />
          </button>

          <div
            ref={sliderRating}
            className="hilangkan-scrollbar"
            style={{
              display: "flex",
              gap: "24px",
              overflowX: "auto",
              scrollBehavior: "smooth",
              padding: "80px 0px  ",
              margin: "-50px 0",
            }}
          >
            {[...dataTopRating, ...dataTopRating].map((film, index) => (
              <div key={index} style={{ flex: "0 0 auto" }}>
                {/* Asumsi: Gunakan komponen Card potret di sini jika ada, atau sesuaikan styling CardLandscape */}
                <CardPortrait
                  gambar={film.gambar}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                />
              </div>
            ))}
          </div>

          <button
            className="panah-slider panah-kanan"
            onClick={() => geserKanan(sliderRating)}
          >
            <img src={IconPanahKanan} alt="Kanan" />
          </button>
        </div>
      </div>

      {/* ========================================== */}
      {/* BARIS 3: FILM TRENDING                     */}
      {/* ========================================== */}
      <div
        className="container-deretan-film"
        style={{ marginTop: "40px", padding: "0 40px" }}
      >
        <h3 style={{ color: "white", marginBottom: "15px" }}>Film Trending</h3>
        <div style={{ position: "relative", width: "100%" }}>
          <button
            className="panah-slider panah-kiri"
            onClick={() => geserKiri(sliderTrending)}
          >
            <img src={IconPanahKiri} alt="Kiri" />
          </button>

          <div
            ref={sliderTrending}
            className="hilangkan-scrollbar"
            style={{
              display: "flex",
              gap: "24px",
              overflowX: "auto",
              scrollBehavior: "smooth",
              padding: "80px 0px  ",
              margin: "-50px 0",
            }}
          >
            {[...dataTrending, ...dataTrending].map((film, index) => (
              <div key={index} style={{ flex: "0 0 auto" }}>
                <CardPortrait
                  gambar={film.gambar}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                />
              </div>
            ))}
          </div>

          <button
            className="panah-slider panah-kanan"
            onClick={() => geserKanan(sliderTrending)}
          >
            <img src={IconPanahKanan} alt="Kanan" />
          </button>
        </div>
      </div>

      {/* ========================================== */}
      {/* BARIS 4: RILIS BARU                        */}
      {/* ========================================== */}
      <div
        className="container-deretan-film"
        style={{ marginTop: "40px", padding: "0 40px", paddingBottom: "50px" }}
      >
        <h3 style={{ color: "white", marginBottom: "15px" }}>Rilis Baru</h3>
        <div style={{ position: "relative", width: "100%" }}>
          <button
            className="panah-slider panah-kiri"
            onClick={() => geserKiri(sliderRilis)}
          >
            <img src={IconPanahKiri} alt="Kiri" />
          </button>

          {/* UBAH DI BARIS 2, BARIS 3, DAN BARIS 4 */}
          <div
            ref={sliderRilis}
            className="hilangkan-scrollbar"
            style={{
              display: "flex",
              gap: "24px",
              overflowX: "auto",
              scrollBehavior: "smooth",
              padding: "80px 0px  ",

              margin: "-50px 0",
            }}
          >
            {[...dataRilisBaru, ...dataRilisBaru].map((film, index) => (
              <div key={index} style={{ flex: "0 0 auto" }}>
                <CardPortrait
                  gambar={film.gambar}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                />
              </div>
            ))}
          </div>

          <button
            className="panah-slider panah-kanan"
            onClick={() => geserKanan(sliderRilis)}
          >
            <img src={IconPanahKanan} alt="Kanan" />
          </button>
        </div>
      </div>

      {/* ========================================== */}
      {/* FOOTER AREA                                */}
      {/* ========================================== */}
      <footer className="footer-container">
        {/* Bagian Kiri: Logo & Copyright */}
        <div className="footer-left">
          {/* Menggunakan variabel logoChild yang sudah kamu import di atas */}
          <img src={logoChild} alt="Chill Logo" className="footer-logo" />
          <p className="footer-copyright">@2023 Chill All Rights Reserved.</p>
        </div>

        {/* Bagian Tengah: Genre */}
        <div className="footer-middle">
          <h4>Genre</h4>
          <div className="genre-grid">
            <div className="genre-column">
              <span>Aksi</span>
              <span>Anak-anak</span>
              <span>Anime</span>
              <span>Britania</span>
            </div>
            <div className="genre-column">
              <span>Drama</span>
              <span>Fantasi Ilmiah & Fantasi</span>
              <span>Kejahatan</span>
              <span>KDrama</span>
            </div>
            <div className="genre-column">
              <span>Komedi</span>
              <span>Petualangan</span>
              <span>Perang</span>
              <span>Romantis</span>
            </div>
            <div className="genre-column">
              <span>Sains & Alam</span>
              <span>Thriller</span>
            </div>
          </div>
        </div>

        {/* Bagian Kanan: Bantuan */}
        <div className="footer-right">
          <h4>Bantuan</h4>
          <div className="bantuan-list">
            <span>FAQ</span>
            <span>Kontak Kami</span>
            <span>Privasi</span>
            <span>Syarat & Ketentuan</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;
