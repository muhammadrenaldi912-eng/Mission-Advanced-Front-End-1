import "../dashboard/dashboard.css";
import { useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import CardLandscape from "../../component/CardLandscape";
import CardPortrait from "../../component/CardPortrait";

import Navbar from "../../component/navbar";
import Footer from "../../component/footer";
import GenreDropdown from "../../component/GenreDropdown";

import DetailFilm from "../../component/DetailFilm";
import PremiumPopup from "../../component/PremiumPopup";

import useWatchlist from "../../hooks/useWatchlist";
import useMelanjutkanTonton from "../../hooks/useMelanjutkanTonton";

import {
  dataSeriesLanjut,
  dataSeriesPersembahan,
  dataTopRatingSeries,
  dataSeriesTrending,
  dataSeriesRilisBaru,
} from "../data-film/data-film-series";

import avatarStreming from "../../assets/img-dasboar-film/tolFilm-avatar.png";
import iconS from "../../assets/svg-global/icon-selengkapnya.svg";
import speakerAtive from "../../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../../assets/svg-global/speaker-nonaktive.svg";
import IconPanahKanan from "../../assets/svg-global/panah-kanan-carousel.svg";
import IconPanahKiri from "../../assets/svg-global/panah-kiri-carousel.svg";

// Reusable slider sub-component (tanpa infinite scroll duplikat)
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


export default function Film() {

  const [isMuted, setIsMuted] = useState(false);


  // Genre filter via URL search params
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedGenre = searchParams.get("genre") || "Semua";

  const handleSelectGenre = (genre) => {
    if (genre === "Semua") {
      setSearchParams({});
    } else {
      setSearchParams({ genre });
    }
  };


  const { toggleWatchlist, isInWatchlist } = useWatchlist();


  const { listTonton, handlePlayFilm } = useMelanjutkanTonton(dataSeriesLanjut);


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState(null);

  const handleBukaModal = (filmData) => {
    setSelectedFilm(filmData);
    setIsModalOpen(true);
  };


  const [isPremiumOpen, setIsPremiumOpen] = useState(false);


  const handlePlayDanPremium = (film) => {
    if (film && film.judul) {
      handlePlayFilm(film);
    }
    // Cek status premium — jika aktif, langsung navigasi ke video player
    if (localStorage.getItem("status_premium") === "aktif") {
      return; // Film sudah di-record di riwayat tonton, navigasi via useMelanjutkanTonton
    }
    setIsPremiumOpen(true);
  };

  // Filter movies by selected genre (support Array dan String)
  const filterByGenre = (list) => {
    if (!list) return [];
    if (selectedGenre === "Semua" || !selectedGenre) return list;

    return list.filter((item) => {
      if (!item.genre) return false;

      if (Array.isArray(item.genre)) {
        return item.genre.some(
          (g) => g.toLowerCase() === selectedGenre.toLowerCase(),
        );
      }

      if (typeof item.genre === "string") {
        return item.genre.toLowerCase().includes(selectedGenre.toLowerCase());
      }

      return false;
    });
  };

  return (
    <div className="dashboard-layout">

      <Navbar menuAktif="film" />


      <div className="film-utama" style={{ position: "relative" }}>

        <GenreDropdown
          selectedGenre={selectedGenre}
          onSelectGenre={handleSelectGenre}
        />

        <img src={avatarStreming} alt="top-film" className="top-film" />


        <div className="value-top" style={{ zIndex: 50 }}>
          <h3>Avatar The Way of Water</h3>
          <p>
            Mengisahkan tentang kelompok orang yang berjuang untuk bertahan
            hidup di dalam sebuah gedung apartemen yang penuh dengan zombie.
            Sayangnya, virus zombie hanya terdapat di dalam area apartemen
            tersebut dan tidak menyebar ke luar kawasan apartemen.
          </p>
          <div className="wraper-top">
            <div className="container-top">
              <button
                className="play-top"
                onClick={() =>
                  handlePlayDanPremium({
                    judul: "Avatar: The Way of Water",
                    gambar: avatarStreming,
                    rating: "4.8",
                    genre: ["Fantasi", "Aksi", "Petualangan"],
                  })
                }
              >
                Main
              </button>

              <button
                className="selengkapnya-top"
                onClick={() =>
                  handleBukaModal({
                    judul: "Avatar: The Way of Water",
                    gambar: avatarStreming,
                    deskripsi:
                      "Mengisahkan tentang kelompok orang yang berjuang untuk bertahan hidup di dalam sebuah gedung apartemen yang penuh dengan zombie.",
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
                alt="volume"
              />
            </div>
          </div>
        </div>
      </div>


      <SectionSlider
        title="Melanjutkan Tonton Film"
        data={filterByGenre(listTonton)}
        isLandscape={true}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlayDanPremium}
        isFilmInWatchlist={isInWatchlist}
        onToggleWatchlist={toggleWatchlist}
      />


      <SectionSlider
        title="Film Persembahan Chill"
        data={filterByGenre(dataSeriesPersembahan)}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlayDanPremium}
        isFilmInWatchlist={isInWatchlist}
        onToggleWatchlist={toggleWatchlist}
      />


      <SectionSlider
        title="Top Rating Film Hari ini"
        data={filterByGenre(dataTopRatingSeries)}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlayDanPremium}
        isFilmInWatchlist={isInWatchlist}
        onToggleWatchlist={toggleWatchlist}
      />


      <SectionSlider
        title="Film Trending"
        data={filterByGenre(dataSeriesTrending)}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlayDanPremium}
        isFilmInWatchlist={isInWatchlist}
        onToggleWatchlist={toggleWatchlist}
      />


      <SectionSlider
        title="Rilis Baru"
        data={filterByGenre(dataSeriesRilisBaru)}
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
