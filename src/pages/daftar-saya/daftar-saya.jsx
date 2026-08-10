import "./daftar-saya.css";
import { useState } from "react";
import CardPortrait from "../../component/CardPortrait";


import { datadaftarSaya } from "../data-film/data-film-dashboard";

import Navbar from "../../component/navbar";
import Footer from "../../component/footer";


import DetailFilm from "../../component/DetailFilm";
import PremiumPopup from "../../component/PremiumPopup";

export default function DaftarSaya() {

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

  return (
    <div className="dashboard-layout daftar-saya-page">
      <Navbar menuAktif="daftarsaya" />

      <div className="daftar-saya-content">
        <h2 className="daftar-saya-title">Daftar Saya</h2>

        <div className="daftar-saya-grid">
        
          {datadaftarSaya.map((film, index) => (
            <div key={index} className="grid-khusus">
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
