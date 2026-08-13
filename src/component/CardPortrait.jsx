import { useState, useRef, useCallback, useMemo, useEffect } from "react";
import "./CardPortrait.css";
import arrowBottom from "../assets/svg-global/panah-bawah.svg";

export default function CardPortrait({
  gambar,
  judul,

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

  // Boundary Constraint: hitung posisi popup berdasarkan rect kartu
  const getPopupStyle = useCallback(() => {
    if (!containerRef.current) {
      return { left: "50%", right: "auto", transform: "translate(-50%, -50%)" };
    }

    const rect = containerRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const popupWidth = viewportWidth <= 480 ? 180 : viewportWidth <= 768 ? 220 : 320;

    // Estimasi posisi popup jika di-center terhadap kartu
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;
    const estimatedLeft = cardCenterX - popupWidth / 2;
    const estimatedRight = cardCenterX + popupWidth / 2;

    // Clamping: cek apakah menembus batas layar
    if (estimatedLeft < 0) {
      // Popup menembus batas kiri — tempel di kiri layar
      return {
        position: "fixed",
        left: "10px",
        right: "auto",
        top: `${cardCenterY}px`,
        transform: "translate(0, -50%)",
        transformOrigin: "left center",
        width: `${popupWidth}px`,
      };
    }
    if (estimatedRight > viewportWidth) {
      // Popup menembus batas kanan — tempel di kanan layar
      return {
        position: "fixed",
        left: "auto",
        right: "10px",
        top: `${cardCenterY}px`,
        transform: "translate(0, -50%)",
        transformOrigin: "right center",
        width: `${popupWidth}px`,
      };
    }

    // Default: posisikan di tengah kartu
    return { left: "50%", right: "auto", transform: "translate(-50%, -50%)", transformOrigin: "center center" };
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

  // Pick dynamic genres (memoized to prevent re-randomizing on each render)
  const displayGenres = useMemo(() => {

    if (Array.isArray(genre)) return genre.slice(0, 3);

    // If string, add 2 extra genres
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
      className="card-portrait-container"
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleCardClick}
      style={{ zIndex: isExpanded ? 999 : 1 }}
    >
      <img
        src={gambar}
        alt={judul || "poster-film"}
        className="foto-portrait"
        loading="lazy"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450' fill='%23282828'%3E%3Crect width='300' height='450'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23555' font-size='14' font-family='sans-serif'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E";
        }}
      />

      {/* Badge wrapper — prevents label overlap */}
      {(premium || epesodebaru || top10) && (
        <div className="badge-wrapper-portrait">
          {premium && <div className="label-premium-portrait">Premium</div>}
          {epesodebaru && (
            <div className="label-episode-portrait">Episode Baru</div>
          )}
        </div>
      )}

      {top10 && (
        <div className="label-top10-portrait">
          Top
          <span> 10</span>
        </div>
      )}

      {isExpanded && (
        <div className="popup-card" style={{ ...getPopupStyle(), top: "50%" }}>
          <img src={gambar} alt="poster-popup" className="popup-gambar"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450' fill='%23282828'%3E%3Crect width='300' height='450'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23555' font-size='14' font-family='sans-serif'%3EGambar tidak tersedia%3C/text%3E%3C/svg%3E";
            }}
          />

          <div className="popup-konten">
            <div className="popup-tombol">
              <div className="tombol-kiri">
                <button
                  type="button"
                  className="btn-play"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onPlayClick) onPlayClick();
                  }}
                >
                  ▶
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

              <button type="button" className="btn-more" onClick={(e) => {
                e.stopPropagation();
                if (onOpenModal) onOpenModal();
              }}>
                <img src={arrowBottom} alt="selengkapnya" />
              </button>
            </div>

            <div className="popup-info">
              <span className="umur">13+</span>
              <span className="episode">16 Episode</span>
            </div>

            <div className="popup-genre">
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
