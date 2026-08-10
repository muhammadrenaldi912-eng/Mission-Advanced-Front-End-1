import { useState, useRef, useCallback } from "react";
import "./CardPortrait.css";

import arrowBottom from "../assets/svg-global/panah-bawah.svg";

export default function CardPortrait({ gambar, epesodebaru, top10, premium, onOpenModal, onPlayClick }) {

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
      return { left: "56%", right: "auto", transform: "translate(2%, -50%)" };
    }
    if (popupAlign === "right") {
      return { left: "auto", right: "-43%", transform: "translate(0, -50%)" };
    }
    // default center
    return { left: "auto%", right: "0", transform: "translate(-50%, -50%)" };
  };

  return (
    <div
      className="card-portrait-container"
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ zIndex: isExpanded ? 999 : 1 }}
    >
      
      <img src={gambar} alt="poster-film" className="foto-portrait" />

      {premium && <div className="label-premium-portrait">Premium</div>}

      {epesodebaru && (
        <div className="label-episode-portrait">Episode Baru</div>
      )}
      {top10 && (
        <div className="label-top10-portrait">
          Top
          <span> 10</span>
        </div>
      )}

      {/* Hover Popup Card */}
      {isExpanded && (
        <div className="popup-card" style={{ ...getPopupStyle(), top: "50%" }}>
          <img src={gambar} alt="poster-popup" className="popup-gambar" />

          <div className="popup-konten">

            <div className="popup-tombol">
              <div className="tombol-kiri">
                <button className="btn-play" onClick={onPlayClick}>▶</button>
                <button className="btn-check">✓</button>
              </div>
              <button className="btn-more" onClick={onOpenModal}>
                <img src={arrowBottom} />
              </button>
            </div>


            <div className="popup-info">
              <span className="umur">13+</span>
              <span className="episode">16 Episode</span>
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
