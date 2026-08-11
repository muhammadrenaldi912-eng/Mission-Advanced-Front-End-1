// My List Page (Watchlist)

import "./daftar-saya.css";
import { useState } from "react";
import CardPortrait from "../../component/CardPortrait";


import Navbar from "../../component/navbar";
import Footer from "../../component/footer";
import DetailFilm from "../../component/DetailFilm";
import PremiumPopup from "../../component/PremiumPopup";


import useWatchlist from "../../hooks/useWatchlist";

export default function DaftarSaya() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState(null);
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);

  const { daftarSaya, hapusDariWatchlist } = useWatchlist();

  const handleBukaModal = (filmData) => {
    setSelectedFilm(filmData);
    setIsModalOpen(true);
  };

  const handleBukaPremium = () => {
    setIsPremiumOpen(true);
  };

  return (
    <div className="dashboard-layout daftar-saya-page">
      <Navbar menuAktif="daftarsaya" />

      <div className="daftar-saya-content">
        <h2 className="daftar-saya-title">Daftar Saya</h2>


        {daftarSaya.length === 0 ? (
          <div
            style={{ textAlign: "center", color: "#888", padding: "60px 0" }}
          >
            <p style={{ fontSize: "18px" }}>Belum ada film di Daftar Saya.</p>
            <p style={{ fontSize: "14px" }}>
              Klik ikon centang / tambah pada film di Beranda untuk menyimpannya
              di sini.
            </p>
          </div>
        ) : (

          <div className="daftar-saya-grid">
            {daftarSaya.map((film, index) => (
              <div key={film.id || film.judul || index} className="grid-khusus">
                <CardPortrait
                  gambar={film.gambar}
                  judul={film.judul}
                  rating={film.rating || "4.5"}
                  genre={film.genre}
                  epesodebaru={film.epesodebaru}
                  top10={film.top10}
                  premium={film.premium}
                  onOpenModal={() => handleBukaModal(film)}
                  onPlayClick={handleBukaPremium}
                  isInWatchlist={true}
                  onToggleWatchlist={() => hapusDariWatchlist(film)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />


      <DetailFilm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        filmData={selectedFilm}
        onPlayClick={handleBukaPremium}
        isInWatchlist={true}
        onToggleWatchlist={() => hapusDariWatchlist(selectedFilm)}
      />


      <PremiumPopup
        isOpen={isPremiumOpen}
        onClose={() => setIsPremiumOpen(false)}
      />
    </div>
  );
}
