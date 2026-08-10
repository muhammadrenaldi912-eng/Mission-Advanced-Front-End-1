import { useState, useRef } from "react";
import "./menuProfil.css";
import { useNavigate } from "react-router-dom";

import Navbar from "../../component/navbar";
import Footer from "../../component/footer";
import CardPortrait from "../../component/CardPortrait";


import DetailFilm from "../../component/DetailFilm";
import PremiumPopup from "../../component/PremiumPopup";


import { pageProfil } from "../data-film/data-film-dashboard";
import avatarDefault from "../../assets/icon-dashboard/icon-profile.png";
import iconFile from "../../assets/svg-global/icon-file.svg";

import warningIcon from "../../assets/svg-global/warning-icon.svg";

export default function MenuProfil() {
  const navigate = useNavigate();


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState(null);

  const handleBukaModal = (filmData) => {
    setSelectedFilm(filmData);
    setIsModalOpen(true);
  };


  const [isPremiumOpen, setIsPremiumOpen] = useState(false);

  const handleBukaPremium = () => {
    setIsPremiumOpen(true);
  };


  const [nama, setNama] = useState(
    () => localStorage.getItem("profil_nama") || "Willem",
  );


  const [email] = useState("Muhammad.Renaldi912@gmail.com");

  const [password, setPassword] = useState(
    () => localStorage.getItem("profil_password") || "12345678",
  );

  const [fotoProfil, setFotoProfil] = useState(() => {
    const saved = localStorage.getItem("profil_foto");
    return saved && saved.trim() !== "" ? saved : avatarDefault;
  });

  const [isPremium] = useState(() => {
    const statusPremium = localStorage.getItem("status_premium");
    return statusPremium === "aktif" ? true : false;
  });


  const fileInputRef = useRef(null);
  const namaInputRef = useRef(null);
  const passwordInputRef = useRef(null);

  const handleKlikUbahFoto = () => {
    fileInputRef.current.click();
  };

  const handleGantiFoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Ukuran file terlalu besar! Maksimal 2MB.");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const hasilBase64 = reader.result;
        setFotoProfil(hasilBase64);

        try {
          localStorage.setItem("profil_foto", hasilBase64);
          console.log(
            "PROFIL: Foto berhasil disimpan.",
          );
          window.dispatchEvent(new Event("avatarBerubah"));
        } catch (error) {
          console.error(
            "PROFIL ERROR: Gagal menyimpan foto. Storage penuh.",
            error,
          );
          alert(
            "Gagal simpan ke memori. Coba pakai foto yang ukurannya lebih kecil lagi (dibawah 1MB).",
          );
        }
      };
      reader.readAsDataURL(file);
    }
  };


  const handleSimpan = () => {
    localStorage.setItem("profil_nama", nama);
    localStorage.setItem("profil_password", password);
    localStorage.setItem("profil_foto", fotoProfil);

    window.dispatchEvent(new Event("avatarBerubah"));
    alert("Data Profil Berhasil Disimpan! ✅");
  };


  const handleLangganan = () => {
    navigate("/menuPremium");
  };

  return (
    <div className="dashboard-layout">

      <Navbar menuAktif="profil" />

      <div className="profil-container">
        <div className="profil-top-section">
          {/* Profile Form */}
          <div className="profil-left">
            <h2 className="profil-title">Profil Saya</h2>


            <div className="profil-avatar-row">
              <img
                src={fotoProfil}
                className="avatar-img"
                alt="Profil User"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = avatarDefault;
                }}
              />
              <div className="avatar-info">
                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  style={{ display: "none" }}
                  onChange={handleGantiFoto}
                />
                <button className="btn-ubah-foto" onClick={handleKlikUbahFoto}>
                  Ubah Foto
                </button>
                <span className="maks-size">
                  <img src={iconFile} className="iconFile" alt="ikon file" />{" "}
                  Maksimal 2MB
                </span>
              </div>
            </div>


            <div className="profil-form">

              <div className="form-group">
                <div className="input-box">
                  <label>Nama Pengguna </label>
                  <span
                    className="icon-edit"
                    onClick={() => namaInputRef.current.focus()}
                    style={{ cursor: "pointer" }}
                  >
                    ✎
                  </span>
                  <input
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    ref={namaInputRef}
                  />
                </div>
              </div>


              <div className="form-group">
                <div className="input-box read-only">
                  <label>Email</label>
                  <input type="email" value={email} readOnly />
                </div>
              </div>


              <div className="form-group">
                <div className="input-box">
                  <label>Kata Sandi</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    ref={passwordInputRef}
                  />
                  <span
                    className="icon-edit"
                    onClick={() => passwordInputRef.current.focus()}
                    style={{ cursor: "pointer" }}
                  >
                    ✎
                  </span>
                </div>
              </div>

              <button className="btn-simpan-profil" onClick={handleSimpan}>
                Simpan
              </button>
            </div>
          </div>

          {/* Subscription Card */}
          <div className="profil-right">
            {isPremium ? (
              /* Premium Active Card */
              <div className="premium-card">
                <div className="badge-aktif">AKTIF</div>
                <h3 className="premium-title">Akun Premium Individual ✨</h3>
                <p className="premium-desc">
                  Saat ini kamu sedang menggunakan akun aktif premium.
                </p>
                <div className="premium-expiry">
                  Berlaku hingga 18 Oktober 2026
                </div>
              </div>
            ) : (
              <div className="kartu-langganan non-premium">
                <div className="non-premium-content">
                  <span className="warning-icon">
                    <img src={warningIcon} alt="warning" />
                  </span>
                  <div>
                    <h3 className="non-premium-title">
                      Saat ini anda belum berlangganan
                    </h3>
                    <p className="non-premium-desc">
                      Dapatkan Akses Tak Terbatas ke Ribuan Film dan Series
                      Kesukaan Kamu!
                    </p>
                    <button
                      className="btn-mulai-langganan"
                      onClick={handleLangganan}
                    >
                      Mulai Berlangganan
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* My List Section */}
        <div className="profil-bottom-section">
          <div className="daftar-saya-header">
            <h3>Daftar Saya</h3>
            <span
              className="lihat-semua"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/daftar-saya")}
            >
              Lihat Semua
            </span>
          </div>

          <div className="daftar-saya-grid">
            {pageProfil.map((film, index) => (
              <div key={index} className="grid-item">
                <CardPortrait
                  gambar={film.gambar}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                  premium={film.premium}
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={handleBukaPremium}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />


      <DetailFilm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        filmData={selectedFilm}
        onPlayClick={handleBukaPremium}
      />


      <PremiumPopup
        isOpen={isPremiumOpen}
        onClose={() => setIsPremiumOpen(false)}
      />
    </div>
  );
}
