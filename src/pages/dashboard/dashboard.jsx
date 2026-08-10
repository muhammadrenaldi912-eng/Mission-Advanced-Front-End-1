import "../../component/navbar.css";
import CardLandscape from "../../component/CardLandscape";
import { useState, useRef } from "react";
import CardPortrait from "../../component/CardPortrait";
import {
  dataFilm,
  dataTopRating,
  dataTrending,
  dataRilisBaru,
} from "../data-film/data-film-dashboard";

import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";
import DetailFilm from "../../component/DetailFilm";
import PremiumPopup from "../../component/PremiumPopup";


import topFilm from "../../assets/img-dasboar-film/D1-duty-after-school.png";
import iconS from "../../assets/svg-global/icon-selengkapnya.svg";
import speakerAtive from "../../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../../assets/svg-global/speaker-nonaktive.svg";
import IconPanahKanan from "../../assets/svg-global/panah-kanan-carousel.svg";
import IconPanahKiri from "../../assets/svg-global/panah-kiri-carousel.svg";

function Dashboard() {
  const [isMuted, setIsMuted] = useState(false);


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState(null);

  const handleBukaModal = (filmData) => {
    setSelectedFilm(filmData);
    setIsModalOpen(true);
  };


  const [isPremiumOpen, setIsPremiumOpen] = useState(false);

  const handleBukaPremium = () => {
    setIsPremiumOpen(true);
  };


  const sliderLanjut = useRef(null);
  const sliderRating = useRef(null);
  const sliderTrending = useRef(null);
  const sliderRilis = useRef(null);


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
      <Navbar menuAktif="" />

      <div className="film-utama">
        <img src={topFilm} alt="top-film" className="top-film" />


        <div className="value-top" style={{ zIndex: 50 }}>
          <h3>Duty After School</h3>
          <p>
            Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
            Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk
            siswa sekolah menengah. Mereka pun segera menjadi pejuang garis
            depan dalam perang.
          </p>
          <div className="wraper-top">
            <div className="container-top">
              <button className="play-top" onClick={handleBukaPremium}>
                Main
              </button>
              <button
                className="selengkapnya-top"
                onClick={() =>
                  handleBukaModal({
                    judul: "Duty After School",
                    gambar: topFilm,
                    deskripsi:
                      "Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan, Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk siswa sekolah menengah.",
                  })
                }
              >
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

      {/* Continue Watching Section */}
      <div
        className="container-deretan-film"
        style={{ marginTop: "10px", padding: "0 clamp(16px, 4vw, 50px)" }}
      >
        <h3 style={{ color: "white", marginBottom: "15px" }}>
          Melanjutkan Tonton Film
        </h3>
        <div style={{ position: "relative", width: "100%" }}>
          <button
            className="panah-slider panah-kiri"
            onClick={() => geserKiri(sliderLanjut)}
            style={{ zIndex: 99 }}
          >
            <img src={IconPanahKiri} alt="Kiri" />
          </button>
          <div
            ref={sliderLanjut}
            className="hilangkan-scrollbar"
            style={{
              display: "flex",
              gap: "16px",
              overflowX: "hidden",
              scrollBehavior: "smooth",
              paddingTop: "300px",
              paddingBottom: "300px",
              marginTop: "-280px",
              marginBottom: "-260px",
            }}
          >
            {[...dataFilm, ...dataFilm].map((film, index) => (
              <div key={index} style={{ flex: "0 0 auto" }}>
                <CardLandscape
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating}
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={handleBukaPremium}
                />
              </div>
            ))}
          </div>

          <button
            className="panah-slider panah-kanan"
            onClick={() => geserKanan(sliderLanjut)}
            style={{ zIndex: 99 }}
          >
            <img src={IconPanahKanan} alt="Kanan" />
          </button>
        </div>
      </div>

      {/* Top Rating Section */}
      <div
        className="container-deretan-film"
        style={{ marginTop: "40px", padding: "0 clamp(16px, 4vw, 58px)" }}
      >
        <h3 style={{ color: "white", marginBottom: "32px" }}>
          Top Rating Film dan Series Hari ini
        </h3>
        <div style={{ position: "relative", width: "100%" }}>
          <button
            className="panah-slider panah-kiri"
            onClick={() => geserKiri(sliderRating)}
            style={{ zIndex: 99 }}
          >
            <img src={IconPanahKiri} alt="Kiri" />
          </button>

          <div
            ref={sliderRating}
            className="hilangkan-scrollbar"
            style={{
              display: "flex",
              gap: "16px",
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
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={handleBukaPremium}
                />
              </div>
            ))}
          </div>

          <button
            className="panah-slider panah-kanan"
            onClick={() => geserKanan(sliderRating)}
            style={{ zIndex: 99 }}
          >
            <img src={IconPanahKanan} alt="Kanan" />
          </button>
        </div>
      </div>

      {/* Trending Section */}
      <div
        className="container-deretan-film"
        style={{ marginTop: "40px", padding: "0 clamp(16px, 4vw, 58px)" }}
      >
        <h3 style={{ color: "white", marginBottom: "32px" }}>Film Trending</h3>
        <div style={{ position: "relative", width: "100%" }}>
          <button
            className="panah-slider panah-kiri"
            onClick={() => geserKiri(sliderTrending)}
            style={{ zIndex: 99 }}
          >
            <img src={IconPanahKiri} alt="Kiri" />
          </button>

          <div
            ref={sliderTrending}
            className="hilangkan-scrollbar"
            style={{
              display: "flex",
              gap: "16px",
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
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={handleBukaPremium}
                />
              </div>
            ))}
          </div>

          <button
            className="panah-slider panah-kanan"
            onClick={() => geserKanan(sliderTrending)}
            style={{ zIndex: 99 }}
          >
            <img src={IconPanahKanan} alt="Kanan" />
          </button>
        </div>
      </div>

      {/* New Releases Section */}
      <div
        className="container-deretan-film"
        style={{
          marginTop: "40px",
          padding: "0 clamp(16px, 4vw, 58px)",
          paddingBottom: "50px",
        }}
      >
        <h3 style={{ color: "white", marginBottom: "32px" }}>Rilis Baru</h3>
        <div style={{ position: "relative", width: "100%" }}>
          <button
            className="panah-slider panah-kiri"
            onClick={() => geserKiri(sliderRilis)}
            style={{ zIndex: 99 }}
          >
            <img src={IconPanahKiri} alt="Kiri" />
          </button>

          <div
            ref={sliderRilis}
            className="hilangkan-scrollbar"
            style={{
              display: "flex",
              gap: "16px",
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
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={handleBukaPremium}
                />
              </div>
            ))}
          </div>

          <button
            className="panah-slider panah-kanan"
            onClick={() => geserKanan(sliderRilis)}
            style={{ zIndex: 99 }}
          >
            <img src={IconPanahKanan} alt="Kanan" />
          </button>
        </div>
      </div>

      <Footer />

      <DetailFilm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        filmData={selectedFilm}
        onPlayClick={handleBukaPremium}
      />

      {/* 5. PREMIUM POPUP */}
      <PremiumPopup
        isOpen={isPremiumOpen}
        onClose={() => setIsPremiumOpen(false)}
      />
    </div>
  );
}

export default Dashboard;
