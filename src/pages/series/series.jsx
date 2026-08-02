import "./series.css";
import "../dashboard/dashboard.css";
import { useState, useRef } from "react";
import CardLandscape from "../../component/CardLandscape";
import CardPortrait from "../../component/CardPortrait";

// IMPORT KOMPONEN GLOBAL
import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";
import GenreDropdown from "../../component/GenreDropdown";

// DATA SERIES
import {
  dataSeriesLanjut,
  dataSeriesPersembahan,
  dataTopRatingSeries,
  dataSeriesTrending,
  dataSeriesRilisBaru,
} from "../data-film/data-film-series";

// ASET HERO & ICON
import topFilm from "../../assets/img-dasboar-film/D1-duty-after-school.png";
import iconS from "../../assets/svg-global/icon-selengkapnya.svg";
import speakerAtive from "../../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../../assets/svg-global/speaker-nonaktive.svg";
import IconPanahKanan from "../../assets/svg-global/panah-kanan-carousel.svg";
import IconPanahKiri from "../../assets/svg-global/panah-kiri-carousel.svg";

// --- KOMPONEN SLIDER INFINITE REUSABLE ---
function SectionSlider({
  title,
  data,
  isLandscape = false,
  activeCard,
  setActiveCard,
}) {
  const sliderRef = useRef(null);

  // Duplikasi data 3x agar infinite loop mulus di layar lebar maupun sempit
  const tripledData = [...data, ...data, ...data];

  const geserKiri = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth } = sliderRef.current;
    const oneSetWidth = scrollWidth / 3;

    // Jika mendekati batas paling kiri (set ke-1), lompat ke tengah (set ke-2) tanpa animasi
    if (scrollLeft <= 50) {
      sliderRef.current.scrollTo({
        left: scrollLeft + oneSetWidth,
        behavior: "instant",
      });
      sliderRef.current.scrollBy({ left: -400, behavior: "smooth" });
    } else {
      sliderRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const geserKanan = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    const oneSetWidth = scrollWidth / 3;

    // Jika mendekati akhir (set ke-3), lompat mundur ke tengah (set ke-2) tanpa animasi
    if (scrollLeft + clientWidth >= scrollWidth - 50) {
      sliderRef.current.scrollTo({
        left: scrollLeft - oneSetWidth,
        behavior: "instant",
      });
      sliderRef.current.scrollBy({ left: 400, behavior: "smooth" });
    } else {
      sliderRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  return (
    <div
      className="container-deretan-film"
      style={{ marginTop: "40px", padding: "0 40px" }}
    >
      <h3 style={{ color: "white", marginBottom: "15px" }}>{title}</h3>
      <div style={{ position: "relative", width: "100%" }}>
        <button
          className="panah-slider panah-kiri"
          onClick={geserKiri}
          style={{ zIndex: 99 }}
        >
          <img src={IconPanahKiri} alt="Kiri" />
        </button>

        <div
          ref={sliderRef}
          className="hilangkan-scrollbar"
          style={{
            display: "flex",
            gap: "24px",
            overflowX: "hidden",
            padding: isLandscape ? "170px 0 160px 0" : "150px 0",
            margin: isLandscape ? "-120px 0" : "-150px 0",
          }}
        >
          {tripledData.map((film, index) => (
            <div
              key={`${film.id || film.judul}-${index}`}
              style={{ flex: "0 0 auto" }}
            >
              {isLandscape ? (
                <CardLandscape
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating}
                  premium={film.premium}
                  isOpen={activeCard === index}
                  onToggle={() =>
                    setActiveCard(activeCard === index ? null : index)
                  }
                />
              ) : (
                <CardPortrait
                  gambar={film.gambar}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                  premium={film.premium}
                />
              )}
            </div>
          ))}
        </div>

        <button
          className="panah-slider panah-kanan"
          onClick={geserKanan}
          style={{ zIndex: 99 }}
        >
          <img src={IconPanahKanan} alt="Kanan" />
        </button>
      </div>
    </div>
  );
}

// --- KOMPONEN UTAMA SERIES ---
export default function Series() {
  const [isMuted, setIsMuted] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  return (
    <div className="dashboard-layout">
      {/* NAVBAR */}
      <Navbar menuAktif="series" />

      {/* HERO SECTION */}
      <div className="film-utama" style={{ position: "relative" }}>
        <GenreDropdown />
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
                alt="volume"
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION SLIDERS */}
      <SectionSlider
        title="Melanjutkan Tonton Series"
        data={dataSeriesLanjut}
        isLandscape={true}
        activeCard={activeCard}
        setActiveCard={setActiveCard}
      />

      <SectionSlider
        title="Series Persembahan Chill"
        data={dataSeriesPersembahan}
      />

      <SectionSlider
        title="Top Rating Series Hari ini"
        data={dataTopRatingSeries}
      />

      <SectionSlider title="Series Trending" data={dataSeriesTrending} />

      <SectionSlider title="Rilis Baru" data={dataSeriesRilisBaru} />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
