import { useState } from "react";
import "./CardPortrait.css";

import arrowBottom from "../assets/svg-global/panah-bawah.svg";

export default function CardPortrait({ gambar, epesodebaru, top10, premium }) {
  // Sakelar untuk mendeteksi apakah kartu sedang diklik/dibuka
  const [isPopUp, setIsPopUp] = useState(false);

  return (
    <div
      className="card-portrait-container"
      onClick={() => setIsPopUp(!isPopUp)}
      onMouseLeave={() => setIsPopUp(false)}
      /* KUNCI PERBAIKANNYA DI SINI: Naikkan kasta saat pop-up aktif */
      style={{ zIndex: isPopUp ? 999 : 1 }}
    >
      {/* KARTU ASLI (BAWAHAN) */}
      <img src={gambar} alt="poster-film" className="foto-portrait" />

      {/* LABEL PREMIUM (Hanya muncul jika premium={true} dipanggil dari data series) */}
      {premium && <div className="label-premium-portrait">Premium</div>}

      {epesodebaru && (
        <div className="label-episode-portrait">Episode Baru</div>
      )}
      {top10 && (
        <div className="label-top10-portrait">
          Top
          <br />
          10
        </div>
      )}

      {/* ========================================== */}
      {/* KARTU POP-UP (MUNCUL KALAU DIKLIK)          */}
      {/* ========================================== */}
      {isPopUp && (
        <div className="popup-card">
          <img src={gambar} alt="poster-popup" className="popup-gambar" />

          <div className="popup-konten">
            {/* Area Tombol */}
            <div className="popup-tombol">
              <div className="tombol-kiri">
                <button className="btn-play">▶</button>
                <button className="btn-check">✓</button>
              </div>
              <button className="btn-more">
                <img src={arrowBottom} />
              </button>
            </div>

            {/* Area Info Umur & Episode */}
            <div className="popup-info">
              <span className="umur">13+</span>
              <span className="episode">2j 32m</span>
            </div>

            <div className="popup-genre">
              <span>• Misteri</span>
              <span> • Kriminal</span>
              <span>• Fantasi</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
