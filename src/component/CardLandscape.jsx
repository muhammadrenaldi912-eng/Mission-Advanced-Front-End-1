import { useState, useRef, useCallback } from "react";
import "./CardLandscape.css";
import ArrowBottom from "../assets/svg-global/panah-bawah.svg";
import starIcon from "../assets/svg-global/star-icon.svg";

export default function CardLandscape({
  gambar,
  judul,
  rating,
  epesodebaru,
  top10,
  premium,
  onOpenModal,
  onPlayClick,
}) {
  /* Hover Delay State */
  const [isExpanded, setIsExpanded] = useState(false);
  const [popupAlign, setPopupAlign] = useState("center"); // "center" | "left" | "right"
  const hoverTimer = useRef(null);
  const containerRef = useRef(null);

  /* Viewport Edge Detection */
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

  /* Popup Position Calculation */
  const getPopupStyle = () => {
    if (popupAlign === "left") {
      return { left: "62%", right: "auto", transform: "translate(9%, -50%)" };
    }
    if (popupAlign === "right") {
      return { left: "auto", right: "-35%", transform: "translate(0, -50%)" };
    }
    // default center
    return { left: "auto%", right: "0", transform: "translate(-50%, -50%)" };
  };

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
            <img src={starIcon} alt="Star" /> {rating}/5.0
          </span>
        </div>
      </div>

      {/* Hover Popup Card */}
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
                <button className="btn-play" onClick={onPlayClick}>
                  ►
                </button>
                <button className="btn-check">✓</button>
              </div>
              <button className="btn-more" onClick={onOpenModal}>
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
