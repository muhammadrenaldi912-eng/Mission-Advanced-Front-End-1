import { useState } from "react";
import "./GenreDropdown.css";

export default function GenreDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="genre-dropdown-container">
      <button className="genre-trigger-btn" onClick={() => setIsOpen(!isOpen)}>
        <span>Genre</span>
        {/* Panah diganti span murni CSS */}
        <span className={isOpen ? "arrow-up" : "arrow-down"}></span>
      </button>

      {isOpen && (
        <div className="genre-popup-box">
          <div className="genre-column-popup">
            <span>Aksi</span>
            <span>Anak-anak</span>
            <span>Anime</span>
            <span>Britania</span>
            <span>Drama</span>
            <span>Fantasi Ilmiah & Fantasi</span>
            <span>Kejahatan</span>
          </div>
          <div className="genre-column-popup">
            <span>KDrama</span>
            <span>Komedi</span>
            <span>Petualangan</span>
            <span>Perang</span>
            <span>Romantis</span>
            <span>Sains & Alam</span>
            <span>Thriller</span>
          </div>
        </div>
      )}
    </div>
  );
}
