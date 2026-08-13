// DetailFilm Modal Component

import { useState } from "react";
import "./DetailFilm.css";
import { getLandscapeImage } from "../utils/getImageMapping";


import speakerAtive from "../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../assets/svg-global/speaker-nonaktive.svg";
import galaxyVol from "../assets/img-dasboar-film/the-galaxy-vol3.png";


import { popUpFilm } from "../pages/data-film/data-film-series";

function DetailFilm({
  isOpen,
  onClose,
  filmData,
  onPlayClick,
  isInWatchlist,
  onToggleWatchlist,
}) {
  const [isVolumeOn, setIsVolumeOn] = useState(false);

  if (!isOpen) return null;

  // Cari gambar landscape via helper — fallback ke gambar portrait asli
  const heroImage = getLandscapeImage(filmData?.judul) || filmData?.gambar || galaxyVol;

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  const handleVolumeToggle = () => {
    setIsVolumeOn(!isVolumeOn);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={handleContentClick}>

        <button className="btn-close-modal" onClick={onClose}>
          &#10005;
        </button>


        <div className="modal-hero">
          <img
            src={heroImage}
            alt={filmData?.judul || "hero-banner"}
            className="hero-image"
          />
          <div className="hero-vignette"></div>

          <div className="hero-content">
            <h1 className="hero-title">
              {filmData?.judul || "Guardian of The Galaxy Vol.3"}
            </h1>

            <div className="hero-actions">
              <div className="actions-left">

                <button
                  type="button"
                  className="btn-primary-play"
                  onClick={onPlayClick}
                >
                  Mulai
                </button>


                <button
                  type="button"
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


              <button
                type="button"
                className="btn-circle-outline btn-volume"
                onClick={handleVolumeToggle}
              >
                <img
                  src={isVolumeOn ? speakerAtive : nonAktiveSpeaker}
                  alt="Toggle Volume"
                />
              </button>
            </div>
          </div>
        </div>


        <div className="modal-body">
          <div className="info-grid">
            <div className="info-left">
              <div className="metadata">
                <span className="meta-item">{filmData?.tahun || "2023"}</span>
                <span className="meta-item">
                  {filmData?.durasi || "2j 29m"}
                </span>
                <span className="meta-rating">
                  {filmData?.ratingUmur || "PG-13"}
                </span>
              </div>
              <p className="synopsis">
                {filmData?.deskripsi ||
                  "Masih goyah karena kehilangan Gamora, Peter Quill mengumpulkan timnya untuk mempertahankan alam semesta dan salah satu dari mereka - sebuah misi yang bisa berarti akhir dari Penjaga jika tidak berhasil."}
              </p>
            </div>

            <div className="info-right">
              <div className="info-row">
                <span className="info-label">Cast</span>
                <span className="info-value">
                  :{" "}
                  {filmData?.cast ||
                    "Chris Pratt, Chukwudi Iwuji, Bradley Cooper, dan lain lain"}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Genre</span>
                <span className="info-value">
                  : {Array.isArray(filmData?.genre) ? filmData.genre.join(' • ') : (filmData?.genre || "Aksi, Petualangan, Komedi")}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Pembuat Film</span>
                <span className="info-value">
                  : {filmData?.pembuatFilm || "James Gunn"}
                </span>
              </div>
            </div>
          </div>


          <div className="recommendations-section">
            <h3>Rekomendasi Serupa</h3>
            <div className="recommendations-grid">
              {popUpFilm &&
                popUpFilm.map((item, index) => (
                  <div className="rec-card" key={item.id || index}>
                    {item.top10 && (
                      <div className="badge-top-right">
                        Top
                        <br />
                        10
                      </div>
                    )}
                    <img src={item.gambar} alt={item.judul} />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailFilm;
