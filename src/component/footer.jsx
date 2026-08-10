import { useState } from "react";
import logoChild from "../assets/svg-global/logo-child.svg";
import "./footer.css";

export default function Footer() {
  const [isGenreOpen, setIsGenreOpen] = useState(false);
  const [isBantuanOpen, setIsBantuanOpen] = useState(false);

  return (
    <footer className="footer-container">
      {/* Logo & Copyright */}
      <div className="footer-left">
        <img src={logoChild} alt="Chill Logo" className="footer-logo" />
        <p className="footer-copyright">@2023 Chill All Rights Reserved</p>
      </div>

      {/* Genre Menu */}
      <div className={`footer-middle ${isGenreOpen ? "open" : ""}`}>
        <div
          className="footer-header-mobile"
          onClick={() => setIsGenreOpen(!isGenreOpen)}
        >
          <h4>Genre</h4>
          <svg
            className="footer-arrow"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 2.5L9.5 7L5 11.5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="genre-grid">
          <div className="genre-column">
            <span>Aksi</span>
            <span>Anak-anak</span>
            <span>Anime</span>
            <span>Britania</span>
          </div>
          <div className="genre-column">
            <span>Drama</span>
            <span>Fantasi Ilmiah & Fantasi</span>
            <span>Kejahatan</span>
            <span>KDrama</span>
          </div>
          <div className="genre-column">
            <span>Komedi</span>
            <span>Petualangan</span>
            <span>Perang</span>
            <span>Romantis</span>
          </div>
          <div className="genre-column">
            <span>Sains & Alam</span>
            <span>Thriller</span>
          </div>
        </div>
      </div>

      {/* Help Menu */}
      <div className={`footer-right ${isBantuanOpen ? "open" : ""}`}>
        <div
          className="footer-header-mobile"
          onClick={() => setIsBantuanOpen(!isBantuanOpen)}
        >
          <h4>Bantuan</h4>
          <svg
            className="footer-arrow"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 2.5L9.5 7L5 11.5"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="bantuan-list">
          <span>FAQ</span>
          <span>Kontak Kami</span>
          <span>Privasi</span>
          <span>Syarat & Ketentuan</span>
        </div>
      </div>
    </footer>
  );
}
