// DetailSeries Modal Component

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./DetailSeries.css";
import { getLandscapeImage } from "../utils/getImageMapping";


import speakerAtive from "../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../assets/svg-global/speaker-nonaktive.svg";
import fotoFilm from "../assets/img-dasboar-film/ted-lasso-series.png";
import list1Pilot from "../assets/img-dasboar-film/pilot-list1.png";
import list2Biscuit from "../assets/img-dasboar-film/biscuit-list2.png";
import list3Crimm from "../assets/img-dasboar-film/trent-crimm-list3.png";
import list4Childer from "../assets/img-dasboar-film/the-childer-list4.png";
import list5Lines from "../assets/img-dasboar-film/tan-lines-list5.png";

// Static episode data
const dataEpisode = [
  {
    id: 1,
    judul: "Pilot",
    durasi: "30 min",
    desc: "American football coach Ted Lasso is hired by a wealthy divorcee to coach the English soccer team AFC Richmond.",
    thumb: list1Pilot,
    progress: "75%",
  },
  {
    id: 2,
    judul: "Biscuits",
    durasi: "29 min",
    desc: "It's Ted's first day of coaching, and fans aren't happy. He makes little headway but remains undeterred as the team...",
    thumb: list2Biscuit,
    progress: "40%",
  },
  {
    id: 3,
    judul: "Trent Crimm: Independent",
    durasi: "30 min",
    desc: "To arrange an in-depth expose, Rebecca pairs cynical journalist Trent Crimm with Ted for a day. Ted and Roy...",
    thumb: list3Crimm,
    progress: "90%",
  },
  {
    id: 4,
    judul: "For The Children",
    durasi: "33 min",
    desc: "Rebecca hosts the team's annual charity benefit, where Ted stages a reconciliation between Roy and Jamie.",
    thumb: list4Childer,
    progress: "20%",
  },
  {
    id: 5,
    judul: "Tan Lines",
    durasi: "31 min",
    desc: "With his wife and son visiting from America, Ted makes drastic changes to the lineup during a critical match.",
    thumb: list5Lines,
    progress: "0%",
  },
];


export default function DetailSeries({
  isOpen,
  onClose,
  filmData,
  isInWatchlist,
  onToggleWatchlist,
}) {
  const navigate = useNavigate();


  const [isMuted, setIsMuted] = useState(true);


  if (!isOpen) return null;

  // Cari gambar landscape via helper — fallback ke gambar portrait asli
  const heroImage = getLandscapeImage(filmData?.judul) || filmData?.gambar || fotoFilm;


  const handlePlaySeries = () => {
    onClose();
    navigate("/video-player");
  };

  return (

    <div className="modal-overlay" onClick={onClose}>

      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        <button className="btn-close-modal" onClick={onClose}>
          ✕
        </button>


        <div className="modal-hero">

          <img
            src={heroImage}
            alt={filmData?.judul || "Ted Lasso"}
            className="hero-image"
          />
          <div className="hero-gradient"></div>

          <div className="hero-info">
            <h2>{filmData?.judul || "Ted Lasso"}</h2>

            <div className="hero-buttons-wrapper">
              <div className="hero-buttons-left">

                <button className="btn-mulai" onClick={handlePlaySeries}>
                  Mulai
                </button>


                <button
                  className={`btn-circle-outline ${isInWatchlist ? "aktif" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onToggleWatchlist) onToggleWatchlist();
                  }}
                  title={
                    isInWatchlist
                      ? "Hapus dari Daftar Saya"
                      : "Tambah ke Daftar Saya"
                  }
                  style={{
                    cursor: "pointer",
                  }}
                >

                  {isInWatchlist ? "✕" : "✓"}
                </button>
              </div>

              <div className="hero-buttons-right">

                <button
                  className="btn-circle-outline btn-volume"
                  onClick={() => setIsMuted(!isMuted)}
                >
                  <img
                    src={isMuted ? nonAktiveSpeaker : speakerAtive}
                    alt="Volume Toggle"
                    className="volume-icon"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>


        <div className="modal-body">
          <div className="info-grid">

            <div className="info-left">
              <div className="info-meta">
                <span>{filmData?.tahun || "2020"}</span>
                <span>{filmData?.episode || "10 episode"}</span>
                <span className="age-rating">
                  {filmData?.ratingUmur || "16+"}
                </span>
              </div>
              <p className="sinopsis">
                {filmData?.deskripsi ||
                  "Pelatih sepak bola perguruan tinggi Amerika Ted Lasso pergi ke London untuk mengelola AFC Richmond, tim sepak bola Liga Utama Inggris yang kesulitan."}
              </p>
            </div>


            <div className="info-right">
              <div className="info-row">
                <span className="info-label">Cast</span>
                <span className="info-value">
                  :{" "}
                  {filmData?.cast ||
                    "Jason Sudeikis, Brett Goldstein, Brendan Hunt, Nick Mohammed, dan lain-lain"}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Genre</span>
                <span className="info-value">
                  : {Array.isArray(filmData?.genre) ? filmData.genre.join(' • ') : (filmData?.genre || "Komedi, Drama, Olahraga")}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Pembuat Film</span>
                <span className="info-value">
                  :{" "}
                  {filmData?.pembuatFilm ||
                    "Brendan Hunt, Joe Kelly, Bill Lawrence"}
                </span>
              </div>
            </div>
          </div>


          <div className="episode-section">
            <h3 className="episode-header-title">Episode</h3>

            <div className="episode-list">
              {dataEpisode.map((ep, index) => (
                <div key={ep.id} className="episode-item">

                  <div className="ep-number">{index + 1}</div>


                  <div className="ep-thumbnail">
                    <img src={ep.thumb} alt={ep.judul} />
                    <div className="progress-bar-container">
                      <div
                        className="progress-bar-fill"
                        style={{ width: ep.progress }}
                      ></div>
                    </div>
                  </div>


                  <div className="ep-details">
                    <div className="ep-title-row">
                      <h4>{ep.judul}</h4>
                      <span className="ep-duration">{ep.durasi}</span>
                    </div>
                    <p>{ep.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
