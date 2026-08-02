import "./CardLandscape.css";
import ArrowBottom from "../assets/svg-global/panah-bawah.svg";

export default function CardLandscape({
  gambar,
  judul,
  rating,
  epesodebaru,
  top10,
  premium, 
  isOpen,
  onToggle,
}) {
  return (
    <div
      className="card-landscape-container"
      /* 1. Klik untuk membuka/mengaktifkan */
      onClick={onToggle}
      /* 2. Saat kursor keluar area kartu, otomatis tertutup */
      onMouseLeave={() => {
        if (isOpen) onToggle();
      }}
      style={{ position: "relative", zIndex: isOpen ? 9999 : 1 }}
    >
      {/* KARTU BIASA */}
      <div className="wadah-landscape">
        <img src={gambar} alt={judul} className="foto-landscape" />

        {/* LABEL PREMIUM (Hanya muncul jika premium={true}) */}
        {premium && <div className="label-premium-landscape">Premium</div>}

        {epesodebaru && <div className="epesode-baru">Episode Baru</div>}
        {top10 && <div className="top10">Top 10</div>}

        <div className="info-landscape">
          <span className="judul-landscape">{judul}</span>
          <span className="rating-landscape">⭐ {rating}/4.5</span>
        </div>
      </div>

      {/* KARTU POP-UP MELAYANG */}
      {isOpen && (
        <div className="popup-card-landscape">
          <img
            src={gambar}
            alt="poster-popup"
            className="popup-gambar-landscape"
          />
          <div className="popup-konten-landscape">
            <div className="popup-tombol-landscape">
              <div className="tombol-kiri">
                <button className="btn-play">►</button>
                <button className="btn-check">✓</button>
              </div>
              <button className="btn-more">
                <img src={ArrowBottom} alt="More" />
              </button>
            </div>

            <span className="epesode">"Epesode 1"</span>
            <div className="durasi-wrapper">
              <div className="line-durasi-container">
                <div className="line-durasi-aktif"></div>
              </div>
              <span className="teks-durasi">1j 50m</span>
            </div>
            <div className="popup-genre-landscape">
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
