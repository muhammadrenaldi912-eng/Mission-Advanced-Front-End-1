import "./dashboard.css";
import CardLandscape from "../../component/CardLandscape";
import { useState, useRef } from "react";
import CardPortrait from "../../component/CardPortrait";
import {
  dataFilm,
  dataTopRating,
  dataTrending,
  dataRilisBaru,
} from "../data-film/data-film-dashboard";

// 1. IMPORT KOMPONEN NAVBAR & FOOTER KITA YANG BARU!
import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";

// Import Assets (Gambar logo, icon profil, dll dihapus dari sini karena sudah pindah ke Navbar)
import topFilm from "../../assets/img-dasboar-film/D1-duty-after-school.png";
import iconS from "../../assets/svg-global/icon-selengkapnya.svg";
import speakerAtive from "../../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../../assets/svg-global/speaker-nonaktive.svg";
import IconPanahKanan from "../../assets/svg-global/panah-kanan-carousel.svg";
import IconPanahKiri from "../../assets/svg-global/panah-kiri-carousel.svg";

function Dashboard() {
  // isProfileOpen dihapus dari sini karena sudah diurus sepenuhnya oleh komponen Navbar
  const [isMuted, setIsMuted] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  // Siapkan 4 tuas untuk masing-masing deretan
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
      const setengahScroll = slider.scrollWidth / 2;

      if (slider.scrollLeft <= 0) {
        slider.style.scrollBehavior = "auto";
        slider.scrollLeft = setengahScroll;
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
      {/* 2. PANGGIL NAVBAR DI SINI (Kodenya jadi sependek ini!) */}
      <Navbar menuAktif="" />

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
                <img src={iconS} alt="info" />
                Selengkapnya
              </button>
              <span>18+</span>
            </div>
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
              paddingTop: "170px",
              paddingBottom: "160px",
              margin: "-120px 0",
            }}
          >
            {[...dataFilm, ...dataFilm].map((film, index) => (
              <div key={index} style={{ flex: "0 0 auto" }}>
                <CardLandscape
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating}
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
              padding: "150px 0px",
              margin: "-150px 0",
            }}
          >
            {[...dataTopRating, ...dataTopRating].map((film, index) => (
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
              padding: "150px 0px",
              margin: "-150px 0",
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

          <div
            ref={sliderRilis}
            className="hilangkan-scrollbar"
            style={{
              display: "flex",
              gap: "24px",
              overflowX: "auto",
              scrollBehavior: "smooth",
              padding: "150px 0px",
              margin: "-150px 0",
            }}
          >
            {[
              ...dataRilisBaru,
              ...dataRilisBaru,
              ...dataRilisBaru,
              ...dataRilisBaru,
            ].map((film, index) => (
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

      {/* 3. PANGGIL FOOTER DI SINI (Kodenya jadi sependek ini!) */}
      <Footer />
    </div>
  );
}

export default Dashboard;
