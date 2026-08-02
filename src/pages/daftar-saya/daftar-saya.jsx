import "./daftar-saya.css";
import "../dashboard/dashboard.css";
import CardPortrait from "../../component/CardPortrait";
import { dataRilisBaru } from "../data-film/data-film-dashboard";

import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";

export default function DaftarSaya() {
  const daftarTontonan = [...dataRilisBaru, ...dataRilisBaru, ...dataRilisBaru];

  return (
    <div
      className="dashboard-layout"
      style={{ backgroundColor: "#181a1c", minHeight: "100vh" }}
    >
      {/* PANGGIL NAVBAR & NYALAKAN MENU DAFTAR SAYA */}
      <Navbar menuAktif="daftarsaya" />

      {/* KONTEN UTAMA: DAFTAR SAYA */}
      <div className="daftar-saya-content">
        <h2
          className="daftar-saya-title"
          style={{ color: "white", padding: "40px 50px 20px", margin: 0 }}
        >
          Daftar Saya
        </h2>
        <div className="daftar-saya-grid" style={{ padding: "0 50px 50px" }}>
          {daftarTontonan.map((film, index) => (
            <div key={index} className="grid-item">
              <CardPortrait
                gambar={film.gambar}
                epesodebaru={film.epesodebaru}
                top10={film.top10}
              />
            </div>
          ))}
        </div>
      </div>

      {/* PANGGIL FOOTER */}
      <Footer />
    </div>
  );
}
