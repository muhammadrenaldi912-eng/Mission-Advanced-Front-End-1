import { useNavigate } from "react-router-dom";
import "./PremiumPopup.css";


import iconDownload from "../assets/svg-global/icon-download.svg";
import iconAds from "../assets/svg-global/icon-ads.svg";
import iconFilm from "../assets/svg-global/icon-film.svg";
import icon4k from "../assets/svg-global/icon-4k.svg";
import iconResponsive from "../assets/svg-global/icon-responsive.svg";
import iconChat from "../assets/svg-global/icon-chat.svg";

export default function PremiumPopup({ isOpen, onClose }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  const handleUpgrade = () => {
    onClose();
    navigate("/menuPremium");
  };

  return (
    <div className="premium-overlay" onClick={onClose}>
      <div className="premium-content" onClick={handleContentClick}>

        <button className="premium-close" onClick={onClose}>
          ✕
        </button>


        <h2 className="premium-title">Layanan Premium🌟</h2>
        <p className="premium-subtitle">
          Tingkatkan paket anda untuk dapat menonton video ini.
        </p>


        <h3 className="premium-why-title">Kenapa Harus Berlangganan?</h3>


        <div className="premium-features-grid">
          <div className="premium-feature-item">
            <img src={iconDownload} alt="Download" className="premium-feature-icon" />
            <span className="premium-feature-label">Download Konten Pilihan</span>
          </div>
          <div className="premium-feature-item">
            <img src={iconAds} alt="No Ads" className="premium-feature-icon" />
            <span className="premium-feature-label">Tidak Ada Iklan</span>
          </div>
          <div className="premium-feature-item">
            <img src={iconFilm} alt="All Content" className="premium-feature-icon" />
            <span className="premium-feature-label">Tonton Semua Konten</span>
          </div>
          <div className="premium-feature-item">
            <img src={icon4k} alt="4K" className="premium-feature-icon" />
            <span className="premium-feature-label">Kualitas Maksimal Sampai Dengan 4K</span>
          </div>
          <div className="premium-feature-item">
            <img src={iconResponsive} alt="Multi Device" className="premium-feature-icon" />
            <span className="premium-feature-label">Tonton di TV, Tablet, Mobile, dan Laptop</span>
          </div>
          <div className="premium-feature-item">
            <img src={iconChat} alt="Subtitle" className="premium-feature-icon" />
            <span className="premium-feature-label">Subtitle Untuk Konten Pilihan</span>
          </div>
        </div>


        <button className="premium-cta-btn" onClick={handleUpgrade}>
          Ubah Jadi Premium
        </button>
      </div>
    </div>
  );
}
