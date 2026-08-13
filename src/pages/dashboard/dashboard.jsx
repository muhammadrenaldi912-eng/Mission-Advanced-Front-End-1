// Dashboard Page (Main Home)

import "./dashboard.css";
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



import useWatchlist from "../../hooks/useWatchlist";
import useMelanjutkanTonton from "../../hooks/useMelanjutkanTonton";


import topFilm from "../../assets/img-dasboar-film/D1-duty-after-school.png";
import iconS from "../../assets/svg-global/icon-selengkapnya.svg";
import speakerAtive from "../../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../../assets/svg-global/speaker-nonaktive.svg";
import IconPanahKanan from "../../assets/svg-global/panah-kanan-carousel.svg";
import IconPanahKiri from "../../assets/svg-global/panah-kiri-carousel.svg";


// Reusable slider sub-component (sama persis dengan film.jsx & series.jsx)
function SectionSlider({
  title,
  data,
  isLandscape = false,
  onOpenModal,
  onPlayClick,
  isFilmInWatchlist,
  onToggleWatchlist,
}) {
  const sliderRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);


  if (!data || data.length === 0) return null;

  // Cek posisi scroll untuk hide/show panah
  const handleScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    setShowLeftArrow(scrollLeft > 0);
    // Toleransi 5px untuk browser decimal rounding
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5);
  };

  const geserKiri = () => {
    if (sliderRef.current) {
      sliderRef.current.style.scrollBehavior = "smooth";
      sliderRef.current.scrollLeft -= 500;
    }
  };

  const geserKanan = () => {
    if (sliderRef.current) {
      sliderRef.current.style.scrollBehavior = "smooth";
      sliderRef.current.scrollLeft += 500;
    }
  };

  return (
    <div
      className="container-deretan-film"
      style={{
        marginTop: isLandscape ? "10px" : "40px",
        padding: "0 clamp(16px, 4vw, 58px)",
        paddingBottom: title === "Rilis Baru" ? "50px" : "0",
      }}
    >
      <h3
        style={{ color: "white", marginBottom: isLandscape ? "15px" : "32px" }}
      >
        {title}
      </h3>
      <div style={{ position: "relative", width: "100%" }}>

        <button
          className="panah-slider panah-kiri"
          onClick={geserKiri}
          style={{
            zIndex: 99,
            opacity: showLeftArrow ? 1 : 0,
            pointerEvents: showLeftArrow ? "auto" : "none",
            transition: "opacity 0.3s ease",
          }}
        >
          <img src={IconPanahKiri} alt="Kiri" />
        </button>


        <div
          ref={sliderRef}
          className="hilangkan-scrollbar"
          onScroll={handleScroll}
          style={{
            display: "flex",
            gap: "16px",
            overflowX: "auto",
            scrollBehavior: "smooth",
            paddingTop: isLandscape ? "300px" : "150px",
            paddingBottom: isLandscape ? "300px" : "150px",
            marginTop: isLandscape ? "-280px" : "-150px",
            marginBottom: isLandscape ? "-260px" : "-150px",
          }}
        >
          {data.map((film, index) => (
            <div
              key={`${film.id || film.judul}-${index}`}
              style={{ flex: "0 0 auto" }}
            >
              {isLandscape ? (
                <CardLandscape
                  gambar={film.gambarLandscape || film.gambar}
                  judul={film.judul}
                  rating={film.rating}
                  genre={film.genre}
                  premium={film.premium}
                  epesodebaru={film.epesodebaru}
                  onOpenModal={() => onOpenModal(film)}
                  onPlayClick={() => onPlayClick(film)}
                  isInWatchlist={isFilmInWatchlist(film.judul)}
                  onToggleWatchlist={() => onToggleWatchlist(film)}
                />
              ) : (
                <CardPortrait
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating}
                  genre={film.genre}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                  premium={film.premium}
                  onOpenModal={() => onOpenModal(film)}
                  onPlayClick={() => onPlayClick(film)}
                  isInWatchlist={isFilmInWatchlist(film.judul)}
                  onToggleWatchlist={() => onToggleWatchlist(film)}
                />
              )}
            </div>
          ))}
        </div>


        <button
          className="panah-slider panah-kanan"
          onClick={geserKanan}
          style={{
            zIndex: 99,
            opacity: showRightArrow ? 1 : 0,
            pointerEvents: showRightArrow ? "auto" : "none",
            transition: "opacity 0.3s ease",
          }}
        >
          <img src={IconPanahKanan} alt="Kanan" />
        </button>
      </div>
    </div>
  );
}


function Dashboard() {

  const [isMuted, setIsMuted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState(null);
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);




  const { toggleWatchlist, isInWatchlist } = useWatchlist();
  const { listTonton, handlePlayFilm } = useMelanjutkanTonton(dataFilm);


  const handlePlayDanPremium = (filmDipilih) => {
    if (filmDipilih && filmDipilih.judul) {
      handlePlayFilm(filmDipilih);
    }
    // Cek status premium — jika aktif, skip PremiumPopup
    if (localStorage.getItem("status_premium") === "aktif") {
      return;
    }
    setIsPremiumOpen(true);
  };


  const handleBukaModal = (filmData) => {
    setSelectedFilm(filmData);
    setIsModalOpen(true);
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
                    genre: ["Aksi", "Horor", "Drama"],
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


      <SectionSlider
        title="Melanjutkan Tonton Film"
        data={listTonton}
        isLandscape={true}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlayDanPremium}
        isFilmInWatchlist={isInWatchlist}
        onToggleWatchlist={toggleWatchlist}
      />


      <SectionSlider
        title="Top Rating Film dan Series Hari ini"
        data={dataTopRating}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlayDanPremium}
        isFilmInWatchlist={isInWatchlist}
        onToggleWatchlist={toggleWatchlist}
      />


      <SectionSlider
        title="Film Trending"
        data={dataTrending}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlayDanPremium}
        isFilmInWatchlist={isInWatchlist}
        onToggleWatchlist={toggleWatchlist}
      />


      <SectionSlider
        title="Rilis Baru"
        data={dataRilisBaru}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlayDanPremium}
        isFilmInWatchlist={isInWatchlist}
        onToggleWatchlist={toggleWatchlist}
      />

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
