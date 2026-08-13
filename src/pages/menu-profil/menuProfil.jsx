import { useState, useRef } from "react";
import "./menuProfil.css";
import { useNavigate } from "react-router-dom";
import { updateUserProfile } from "../../services/api/userService";
import { showToast } from "../../component/Toast";

import Navbar from "../../component/navbar";
import Footer from "../../component/footer";
import CardPortrait from "../../component/CardPortrait";


import DetailFilm from "../../component/DetailFilm";
import PremiumPopup from "../../component/PremiumPopup";


import { pageProfil } from "../data-film/data-film-dashboard";
import avatarDefault from "../../assets/icon-dashboard/icon-profile.png";
import iconFile from "../../assets/svg-global/icon-file.svg";

import warningIcon from "../../assets/svg-global/Warning-icon.svg";
import useWatchlist from "../../hooks/useWatchlist";

export default function MenuProfil() {
  const navigate = useNavigate();


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState(null);

  const handleBukaModal = (filmData) => {
    setSelectedFilm(filmData);
    setIsModalOpen(true);
  };


  const [isPremiumOpen, setIsPremiumOpen] = useState(false);

  const { toggleWatchlist, isInWatchlist } = useWatchlist();

  // Cek status premium dari localStorage
  const isPremiumActive = () => localStorage.getItem("status_premium") === "aktif";

  const handlePlayDanPremium = (film) => {
    if (isPremiumActive()) {
      // Premium aktif — langsung navigasi ke video player
      navigate("/video-player");
    } else {
      setIsPremiumOpen(true);
    }
  };


  const [nama, setNama] = useState(
    () => localStorage.getItem("profil_nama") || "Willem",
  );


  const [email, setEmail] = useState(
    () => localStorage.getItem("profil_email") || "Muhammad.Renaldi912@gmail.com",
  );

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

  // Kompresi gambar via HTML5 Canvas (maks 800px, JPEG quality 0.6)
  const compressImage = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          let width = img.width;
          let height = img.height;
          const maxSize = 800;

          // Maintain aspect ratio, max 800px
          if (width > height) {
            if (width > maxSize) {
              height = Math.round((height * maxSize) / width);
              width = maxSize;
            }
          } else {
            if (height > maxSize) {
              width = Math.round((width * maxSize) / height);
              height = maxSize;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);

          const compressedBase64 = canvas.toDataURL("image/jpeg", 0.6);
          resolve(compressedBase64);
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleGantiFoto = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Ukuran file terlalu besar! Maksimal 5MB.");
        return;
      }

      try {
        const hasilBase64 = await compressImage(file);
        setFotoProfil(hasilBase64);

        try {
          localStorage.setItem("profil_foto", hasilBase64);
          console.log("PROFIL: Foto berhasil dikompresi dan disimpan.");
          window.dispatchEvent(new Event("avatarBerubah"));
        } catch (error) {
          console.error("PROFIL ERROR: Gagal menyimpan foto. Storage penuh.", error);
          alert("Gagal simpan ke memori. Coba pakai foto yang ukurannya lebih kecil lagi.");
        }
      } catch (err) {
        console.error("PROFIL ERROR: Gagal mengompresi gambar.", err);
        alert("Gagal memproses gambar. Coba foto lain.");
      }
    }
  };


  const [isLoading, setIsLoading] = useState(false);


  const handleSimpan = async () => {
    setIsLoading(true);
    try {
      const userId = localStorage.getItem("user_id") || "1";
      const payload = {
        nama,
        email,
        password,
        foto: fotoProfil,
      };

      await updateUserProfile(userId, payload);

      // Simpan ke localStorage setelah API sukses
      localStorage.setItem("profil_nama", nama);
      localStorage.setItem("profil_email", email);
      localStorage.setItem("profil_password", password);
      localStorage.setItem("profil_foto", fotoProfil);

      window.dispatchEvent(new Event("avatarBerubah"));
      showToast("Data Profil Berhasil Disimpan! ✅", "success");
    } catch (err) {
      console.warn("⚠️ Gagal update profil ke API:", err.message);
      // Fallback: tetap simpan ke localStorage
      localStorage.setItem("profil_nama", nama);
      localStorage.setItem("profil_email", email);
      localStorage.setItem("profil_password", password);
      localStorage.setItem("profil_foto", fotoProfil);
      window.dispatchEvent(new Event("avatarBerubah"));
      showToast("Profil disimpan lokal. Sinkronisasi server tertunda.", "info");
    } finally {
      setIsLoading(false);
    }
  };


  const handleLangganan = () => {
    navigate("/menuPremium");
  };

  return (
    <div className="dashboard-layout">

      <Navbar menuAktif="profil" />

      <div className="profil-container">
        <div className="profil-top-section">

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
                  Maksimal 5MB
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
                <div className="input-box">
                  <label>Email</label>
                  <span
                    className="icon-edit"
                    style={{ cursor: "pointer" }}
                  >
                    ✎
                  </span>
                  <input
                    type="email"
                    value={email}
                    readOnly
                  />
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

              <button className="btn-simpan-profil" onClick={handleSimpan} disabled={isLoading}>
                {isLoading ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </div>


          <div className="profil-right">
            {isPremium ? (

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
                  judul={film.judul}
                  rating={film.rating}
                  genre={film.genre}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                  premium={film.premium}
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={() => handlePlayDanPremium(film)}
                  isInWatchlist={isInWatchlist(film.judul)}
                  onToggleWatchlist={() => toggleWatchlist(film)}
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
        onPlayClick={() => handlePlayDanPremium(selectedFilm)}
        isInWatchlist={isInWatchlist(selectedFilm?.judul)}
        onToggleWatchlist={() => toggleWatchlist(selectedFilm)}
      />


      <PremiumPopup
        isOpen={isPremiumOpen}
        onClose={() => setIsPremiumOpen(false)}
      />
    </div>
  );
}
