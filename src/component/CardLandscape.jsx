// CardLandscape Component — Horizontal film card with hover popup
// Uses useMemo so random genres don't change on re-render

import { useState, useRef, useCallback, useMemo } from "react";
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
  const [popupAlign, setPopupAlign] = useState("center");
  const hoverTimer = useRef(null);
  const containerRef = useRef(null);

  // Detect card position relative to viewport edges
  const detectEdge = useCallback(() => {
    if (!containerRef.current) return "center";
    const rect = containerRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;

    if (rect.left < 120) return "left";
    if (rect.right > viewportWidth - 120) return "right";

    return "center";
  }, []);


  const handleMouseEnter = () => {
    hoverTimer.current = setTimeout(() => {
      setPopupAlign(detectEdge());
      setIsExpanded(true);
    }, 600);
  };


  const handleMouseLeave = () => {
    clearTimeout(hoverTimer.current);
    setIsExpanded(false);
  };


  const getPopupStyle = () => {
    if (popupAlign === "left") {
      return { left: "62%", right: "auto", transform: "translate(9%, -50%)" };
    }
    if (popupAlign === "right") {
      return { left: "auto", right: "-35%", transform: "translate(0, -50%)" };
    }
    return { left: "auto%", right: "0", transform: "translate(-50%, -50%)" };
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
      style={{ position: "relative", zIndex: isExpanded ? 9999 : 1 }}
    >
      <div className="wadah-landscape">

        <img src={gambar} alt={judul} className="foto-landscape" />


        {premium && <div className="label-premium-landscape">Premium</div>}
        {epesodebaru && <div className="epesode-baru">Episode Baru</div>}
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
