// GenreDropdown Component — Filter films/series by genre
// Genre list is synced with CardPortrait and CardLandscape

import { useState } from "react";
import "./GenreDropdown.css";

export default function GenreDropdown({ selectedGenre, onSelectGenre }) {

  const [isOpen, setIsOpen] = useState(false);

  // "Semua" shows all films without filtering
  const daftarGenreKiri = [
    "Semua",
    "Aksi",
    "Anime",
    "Drama",
    "Fantasi",
    "Horor",
    "Kriminal",
  ];

  const daftarGenreKanan = [
    "KDrama",
    "Komedi",
    "Misteri",
    "Petualangan",
    "Romantis",
    "Sci-Fi",
    "Thriller",
  ];


  const handlePilihGenre = (genre) => {

    if (onSelectGenre) {
      onSelectGenre(genre);
    }

    setIsOpen(false);
  };

  return (
    <div className="genre-dropdown-container">

      <button className="genre-trigger-btn" onClick={() => setIsOpen(!isOpen)}>

        <span>
          {selectedGenre && selectedGenre !== "Semua" ? selectedGenre : "Genre"}
        </span>
        <span className={isOpen ? "arrow-up" : "arrow-down"}></span>
      </button>


      {isOpen && (
        <div className="genre-popup-box">

          <div className="genre-column-popup">
            {daftarGenreKiri.map((genre) => (
              <span
                key={genre}
                onClick={() => handlePilihGenre(genre)}
                style={{
                  cursor: "pointer",
                  // Mark currently active genre
                  fontWeight: selectedGenre === genre ? "bold" : "normal",
                  color: selectedGenre === genre ? "#3b82f6" : undefined,
                }}
              >
                {genre}
              </span>
            ))}
          </div>


          <div className="genre-column-popup">
            {daftarGenreKanan.map((genre) => (
              <span
                key={genre}
                onClick={() => handlePilihGenre(genre)}
                style={{
                  cursor: "pointer",
                  fontWeight: selectedGenre === genre ? "bold" : "normal",
                  color: selectedGenre === genre ? "#3b82f6" : undefined,
                }}
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
