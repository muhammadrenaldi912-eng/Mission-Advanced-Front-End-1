import { useNavigate } from "react-router-dom";
import "./menuPremium.css";
import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";


import iconDownload from "../../assets/svg-global/icon-download.svg";
import iconAds from "../../assets/svg-global/icon-ads.svg";
import iconFilm from "../../assets/svg-global/icon-film.svg";
import icon4K from "../../assets/svg-global/icon-4k.svg";
import iconResponsive from "../../assets/svg-global/icon-responsive.svg";
import iconChat from "../../assets/svg-global/icon-chat.svg";


const dataKeuntungan = [
  { icon: iconDownload, judul: "Download Konten Pilihan" },
  { icon: iconAds, judul: "Tidak Ada Iklan" },
  { icon: iconFilm, judul: "Tonton Semua Konten" },
  { icon: icon4K, judul: "Kualitas Maksimal Sampai Dengan 4K" },
  { icon: iconResponsive, judul: "Tonton di TV, Tablet, Mobile, dan Laptop" },
  { icon: iconChat, judul: "Subtitle Untuk Konten Pilihan" },
];


const dataPaket = [
  {
    nama: "Individual",
    harga: "Rp49.999",
    akun: "1 Akun",
    fitur: ["Tidak ada iklan", "Kualitas 720p", "Download konten pilihan"],
  },
  {
    nama: "Berdua",
    harga: "Rp79.999",
    akun: "2 Akun",
    fitur: ["Tidak ada iklan", "Kualitas 1080p", "Download konten pilihan"],
  },
  {
    nama: "Keluarga",
    harga: "Rp159.999",
    akun: "5-7 Akun",
    fitur: ["Tidak ada iklan", "Kualitas 4K", "Download konten pilihan"],
  },
];

export default function MenuPremium() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-layout premium-page">
      <Navbar menuAktif="premium" />

      <div className="benefit-section">
        <h2 className="section-title">Kenapa Harus Berlangganan?</h2>
        <div className="benefit-grid">
          {dataKeuntungan.map((item, index) => (
            <div key={index} className="benefit-item">

              <div className="benefit-icon">
                <img src={item.icon} alt={item.judul} />
              </div>

              <p className="benefit-text">{item.judul}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="pricing-section">
        <div className="pricing-header">
          <h2 className="section-title">Pilih Paketmu</h2>
          <p className="section-subtitle">Temukan paket sesuai kebutuhanmu!</p>
        </div>

        <div className="pricing-cards-container">
          {dataPaket.map((paket, index) => (
            <div key={index} className="pricing-card">
              <div className="badge-paket">{paket.nama}</div>

              <div className="pricing-info">
                <p className="harga-teks">
                  Mulai dari <strong>{paket.harga}</strong>/bulan
                </p>
                <p className="akun-teks">{paket.akun}</p>
              </div>

              <ul className="fitur-list">
                {paket.fitur.map((fiturItem, i) => (
                  <li key={i}>
                    <span className="check-icon">✓</span> {fiturItem}
                  </li>
                ))}
              </ul>

              <div className="card-footer">
                <button
                  className="btn-langganan"
                  onClick={() => navigate("/pembayaran")}
                >
                  Langganan
                </button>
                <p className="snk-teks">Syarat dan Ketentuan Berlaku</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
