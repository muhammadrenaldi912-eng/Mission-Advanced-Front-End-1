import "../dashboard/dashboard.css";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import CardLandscape from "../../component/CardLandscape";
import CardPortrait from "../../component/CardPortrait";


import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";
import GenreDropdown from "../../component/GenreDropdown";
import DetailSeries from "../../component/DetailSeries";


import {
  dataSeriesLanjut,
  dataSeriesPersembahan,
  dataTopRatingSeries,
  dataSeriesTrending,
  dataSeriesRilisBaru,
} from "../data-film/data-film-series";


import topSeries from "../../assets/img-dasboar-film/top-series.png";
import iconS from "../../assets/svg-global/icon-selengkapnya.svg";
import speakerAtive from "../../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../../assets/svg-global/speaker-nonaktive.svg";
import IconPanahKanan from "../../assets/svg-global/panah-kanan-carousel.svg";
import IconPanahKiri from "../../assets/svg-global/panah-kiri-carousel.svg";

/* Section Slider */
function SectionSlider({
  title,
  data,
  isLandscape = false,
  onOpenModal,
  onPlayClick,
}) {
  const sliderRef = useRef(null);

  const [activeCard, setActiveCard] = useState(null);

  const tripledData = [...data, ...data, ...data];

  const geserKiri = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth } = sliderRef.current;
    const oneSetWidth = scrollWidth / 3;

    if (scrollLeft <= 50) {
      sliderRef.current.style.scrollBehavior = "auto";
      sliderRef.current.scrollLeft = scrollLeft + oneSetWidth;
      setTimeout(() => {
        sliderRef.current.style.scrollBehavior = "smooth";
        sliderRef.current.scrollLeft -= 500;
      }, 20);
    } else {
      sliderRef.current.style.scrollBehavior = "smooth";
      sliderRef.current.scrollLeft -= 500;
    }
  };

  const geserKanan = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
    const oneSetWidth = scrollWidth / 3;

    if (scrollLeft + clientWidth >= scrollWidth - 50) {
      sliderRef.current.style.scrollBehavior = "auto";
      sliderRef.current.scrollLeft = scrollLeft - oneSetWidth;
      setTimeout(() => {
        sliderRef.current.style.scrollBehavior = "smooth";
        sliderRef.current.scrollLeft += 500;
      }, 20);
    } else {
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
          style={{ zIndex: 99 }}
        >
          <img src={IconPanahKiri} alt="Kiri" />
        </button>

        <div
          ref={sliderRef}
          className="hilangkan-scrollbar"
          style={{
            display: "flex",
            gap: "16px",
            overflowX: "hidden",
            scrollBehavior: "smooth",
            paddingTop: isLandscape ? "300px" : "150px",
            paddingBottom: isLandscape ? "300px" : "150px",
            marginTop: isLandscape ? "-280px" : "-150px",
            marginBottom: isLandscape ? "-260px" : "-150px",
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
                  epesodebaru={film.epesodebaru}
                  isOpen={activeCard === index}
                  onToggle={() =>
                    setActiveCard(activeCard === index ? null : index)
                  }
                  onOpenModal={() => onOpenModal(film)}
                  onPlayClick={onPlayClick}
                />
              ) : (
                <CardPortrait
                  gambar={film.gambar}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                  premium={film.premium}
                  // CardPortrait with toggle support
                  isOpen={activeCard === index}
                  onToggle={() =>
                    setActiveCard(activeCard === index ? null : index)
                  }
                  onOpenModal={() => onOpenModal(film)}
                  onPlayClick={onPlayClick}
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

/* Series Page */
export default function Series() {
  const [isMuted, setIsMuted] = useState(false);
  const navigate = useNavigate();

  const handlePlaySeries = () => {
    navigate("/video-player");
  };

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSeries, setSelectedSeries] = useState(null);

  const handleBukaModal = (seriesData) => {
    setSelectedSeries(seriesData);
    setIsModalOpen(true);
  };

  return (
    <div className="dashboard-layout">
      <Navbar menuAktif="series" />

      <div className="film-utama" style={{ position: "relative" }}>
        <GenreDropdown />

        <img src={topSeries} alt="top-film" className="top-film" />

        <div className="value-top" style={{ zIndex: 50 }}>
          <h3>Happiness</h3>
          <p>
            Mengisahkan tentang kelompok orang yang berjuang untuk bertahan
            hidup di dalam sebuah gedung apartemen yang penuh dengan zombie.
            Sayangnya, virus zombie hanya terdapat di dalam area apartemen
            tersebut dan tidak menyebar ke luar kawasan apartemen.
          </p>
          <div className="wraper-top">
            <div className="container-top">
              <button className="play-top" onClick={handlePlaySeries}>
                Main
              </button>

              <button
                className="selengkapnya-top"
                onClick={() =>
                  handleBukaModal({
                    judul: "Happiness",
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
        title="Melanjutkan Tonton Series"
        data={dataSeriesLanjut}
        isLandscape={true}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlaySeries}
      />

      <SectionSlider
        title="Series Persembahan Chill"
        data={dataSeriesPersembahan}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlaySeries}
      />

      <SectionSlider
        title="Top Rating Series Hari ini"
        data={dataTopRatingSeries}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlaySeries}
      />

      <SectionSlider
        title="Series Trending"
        data={dataSeriesTrending}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlaySeries}
      />

      <SectionSlider
        title="Rilis Baru"
        data={dataSeriesRilisBaru}
        onOpenModal={handleBukaModal}
        onPlayClick={handlePlaySeries}
      />

      <Footer />

      <DetailSeries
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        filmData={selectedSeries}
      />
    </div>
  );
}
