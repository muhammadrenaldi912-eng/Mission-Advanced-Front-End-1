// Dashboard Page (Main Home)

import "../../component/navbar.css";
import CardLandscape from "../../component/CardLandscape";
import { useState, useRef } from "react";
import CardPortrait from "../../component/CardPortrait";

// Local data (fallback if API is offline)
import {
  dataFilm,
  dataTopRating,
  dataTrending,
  dataRilisBaru,
} from "../data-film/data-film-dashboard";


import Navbar from "../../component/navbar";
import Footer from "../../component/footer";
import DetailFilm from "../../component/DetailFilm";
import PremiumPopup from "../../component/PremiumPopup";


import useFilms from "../../hooks/useFilms";
import useWatchlist from "../../hooks/useWatchlist";
import useMelanjutkanTonton from "../../hooks/useMelanjutkanTonton";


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
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);

  // Fetch from MockAPI, fallback to local data
  const { films: dataApiTopRating } = useFilms(dataTopRating);


  const { toggleWatchlist, isInWatchlist } = useWatchlist();
  const { listTonton, handlePlayFilm } = useMelanjutkanTonton(dataFilm);


  const handlePlayDanPremium = (filmDipilih) => {
    if (filmDipilih && filmDipilih.judul) {
      handlePlayFilm(filmDipilih);
    }
    setIsPremiumOpen(true);
  };


  const handleBukaModal = (filmData) => {
    setSelectedFilm(filmData);
    setIsModalOpen(true);
  };


  const sliderLanjut = useRef(null);
  const sliderRating = useRef(null);
  const sliderTrending = useRef(null);
  const sliderRilis = useRef(null);


  const geserKiri = (sliderRef) => {
    if (sliderRef.current) {
      sliderRef.current.style.scrollBehavior = "smooth";
      sliderRef.current.scrollLeft -= 500;
    }
  };


  const geserKanan = (sliderRef) => {
    if (sliderRef.current) {
      sliderRef.current.style.scrollBehavior = "smooth";
      sliderRef.current.scrollLeft += 500;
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
              <button
                className="play-top"
                onClick={() =>
                  handlePlayDanPremium({
                    judul: "Duty After School",
                    gambar: topFilm,
                    rating: "4.5",
                    genre: "Aksi",
                  })
                }
              >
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
              overflowX: "auto",
              scrollBehavior: "smooth",
              paddingTop: "300px",
              paddingBottom: "300px",
              marginTop: "-280px",
              marginBottom: "-260px",
            }}
          >
            {listTonton.map((film, index) => (
              <div key={`lanjut-${film.id}-${index}`} style={{ flex: "0 0 auto" }}>
                <CardLandscape
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating || "4.5"}
                  genre={film.genre}
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={() => handlePlayDanPremium(film)}
                  isInWatchlist={isInWatchlist(film.judul)}
                  onToggleWatchlist={() => toggleWatchlist(film)}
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
            {dataApiTopRating.map((film, index) => (
              <div key={`rating-${film.id}-${index}`} style={{ flex: "0 0 auto" }}>
                <CardPortrait
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating || "4.5"}
                  genre={film.genre}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={() => handlePlayDanPremium(film)}
                  isInWatchlist={isInWatchlist(film.judul)}
                  onToggleWatchlist={() => toggleWatchlist(film)}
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
            {dataTrending.map((film, index) => (
              <div key={`trending-${film.id}-${index}`} style={{ flex: "0 0 auto" }}>
                <CardPortrait
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating || "4.5"}
                  genre={film.genre}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={() => handlePlayDanPremium(film)}
                  isInWatchlist={isInWatchlist(film.judul)}
                  onToggleWatchlist={() => toggleWatchlist(film)}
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
            {dataRilisBaru.map((film, index) => (
              <div key={`rilis-${film.id}-${index}`} style={{ flex: "0 0 auto" }}>
                <CardPortrait
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating || "4.5"}
                  genre={film.genre}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={() => handlePlayDanPremium(film)}
                  isInWatchlist={isInWatchlist(film.judul)}
                  onToggleWatchlist={() => toggleWatchlist(film)}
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
        onPlayClick={() => handlePlayDanPremium(selectedFilm)}
        isInWatchlist={isInWatchlist(selectedFilm?.judul)}
        onToggleWatchlist={() => toggleWatchlist(selectedFilm)}
      />


      <PremiumPopup
        isOpen={isPremiumOpen}
        onClose={() => setIsPremiumOpen(false)}
      />
    </div>
  );
}

export default Dashboard;
