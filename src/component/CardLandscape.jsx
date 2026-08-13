// CardLandscape Component — Horizontal film card with hover popup
// Uses useMemo so random genres don't change on re-render

import { useState, useRef, useMemo, useEffect } from "react";
import "./CardLandscape.css";
import ArrowBottom from "../assets/svg-global/panah-bawah.svg";
import starIcon from "../assets/svg-global/star-icon.svg";

export default function CardLandscape({
  gambar,
  judul,
  rating,
  genre,
  epesodebaru,
  top10,
  premium,
  onOpenModal,
  onPlayClick,
  isInWatchlist,
  onToggleWatchlist,
}) {


  const [isExpanded, setIsExpanded] = useState(false);
  const hoverTimer = useRef(null);
  const leaveTimer = useRef(null);
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  // Deteksi mobile saat mount dan resize
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Desktop: hover trigger dengan delay
  const handleMouseEnter = () => {
    if (isMobile) return;
    clearTimeout(leaveTimer.current);
    hoverTimer.current = setTimeout(() => {
      setIsExpanded(true);
    }, 600);
  };

  const handleMouseLeave = () => {
    if (isMobile) return;
    clearTimeout(hoverTimer.current);
    leaveTimer.current = setTimeout(() => {
      setIsExpanded(false);
    }, 200);
  };

  // Mobile: klik toggle popup
  const handleCardClick = () => {
    if (!isMobile) return;
    setIsExpanded((prev) => !prev);
  };


  const getPopupStyle = () => {
    if (!containerRef.current) {
      return { left: "50%", right: "auto", transform: "translate(-50%, -50%)" };
    }

    const rect = containerRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const popupWidth = Math.min(rect.width * 1.15, viewportWidth - 20);
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;

    // Estimate popup edges if centered
    const estimatedLeft = cardCenterX - popupWidth / 2;
    const estimatedRight = cardCenterX + popupWidth / 2;

    if (estimatedLeft < 10) {
      // Near left edge — fixed, flush left
      return {
        position: "fixed",
        left: "10px",
        right: "auto",
        top: `${cardCenterY}px`,
        transform: "translate(0, -50%)",
        width: `${popupWidth}px`,
      };
    }
    if (estimatedRight > viewportWidth - 10) {
      // Near right edge — fixed, flush right
      return {
        position: "fixed",
        left: "auto",
        right: "10px",
        top: `${cardCenterY}px`,
        transform: "translate(0, -50%)",
        width: `${popupWidth}px`,
      };
    }

    // Default: center on card
    return { left: "50%", right: "auto", transform: "translate(-50%, -50%)" };
  };

  // Pick dynamic genres (memoized to prevent re-randomizing on each render)
  const displayGenres = useMemo(() => {

    if (Array.isArray(genre)) return genre.slice(0, 3);


    if (typeof genre === "string") {
      const extraGenres = [
        "Aksi",
        "Anime",
        "Drama",
        "Fantasi",
        "Horor",
        "Kriminal",
        "KDrama",
        "Komedi",
        "Misteri",
        "Petualangan",
        "Romantis",
        "Sci-Fi",
        "Thriller",
      ];

      // Use deterministic seed from title length for pure function
      const seed = judul ? judul.length + judul.charCodeAt(0) : 0;
      const index1 = seed % extraGenres.length;
      const index2 = (seed + 3) % extraGenres.length;
      
      const randomExtras = [extraGenres[index1], extraGenres[index2]]
        .filter((g) => g !== genre)
        .slice(0, 2);

      // Ensure at least 2 extra genres
      if (randomExtras.length < 2) {
        randomExtras.push(extraGenres[(seed + 5) % extraGenres.length]);
      }

      return [genre, ...randomExtras];
    }


    return ["Misteri", "Kriminal", "Fantasi"];
  }, [genre, judul]);


  return (
    <div
      className="card-landscape-container"
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      style={{ position: "relative", zIndex: isExpanded ? 9999 : 1 }}
    >
      <div className="wadah-landscape">

        <img src={gambar} alt={judul} className="foto-landscape"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='438' height='234' fill='%23282828'%3E%3Crect width='438' height='234'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23555' font-size='14' font-family='sans-serif'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E";
          }}
        />


        {/* Badge wrapper — prevents label overlap */}
        {(premium || epesodebaru) && (
          <div className="badge-wrapper-landscape">
            {premium && <div className="label-premium-landscape">Premium</div>}
            {epesodebaru && <div className="epesode-baru">Episode Baru</div>}
          </div>
        )}
        {top10 && <div className="top10">Top 10</div>}


        <div className="info-landscape">
          <span className="judul-landscape">{judul}</span>
          <span className="rating-landscape">
            <img src={starIcon} alt="Star" /> {rating || "4.5"}/5.0
          </span>
        </div>
      </div>


      {isExpanded && (
        <div
          className="popup-card-landscape"
          style={{ ...getPopupStyle(), top: "50%" }}
        >
          <img
            src={gambar}
            alt="poster-popup"
            className="popup-gambar-landscape"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='438' height='210' fill='%23282828'%3E%3Crect width='438' height='210'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23555' font-size='14' font-family='sans-serif'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E";
            }}
          />
          <div className="popup-konten-landscape">

            <div className="popup-tombol-landscape">
              <div className="tombol-kiri">

                <button
                  type="button"
                  className="btn-play"
                  onClick={onPlayClick}
                >
                  ►
                </button>


                <button
                  type="button"
                  className={`btn-check ${isInWatchlist ? "aktif" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onToggleWatchlist) onToggleWatchlist();
                  }}
                  title={
                    isInWatchlist
                      ? "Hapus dari Daftar Saya"
                      : "Tambahkan ke Daftar Saya"
                  }
                  style={{ cursor: "pointer" }}
                >
                  {isInWatchlist ? "✕" : "✓"}
                </button>
              </div>


              <button type="button" className="btn-more" onClick={onOpenModal}>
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
              {displayGenres.map((g, index) => (
                <span key={index}>
                  {index > 0 && <span className="mx-1"> • </span>}
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
