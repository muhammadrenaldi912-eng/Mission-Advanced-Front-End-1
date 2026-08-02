import "./fim.css"; // Atau film.css tergantung namamu
import "../dashboard/dashboard.css";
import CardPortrait from "../../component/CardPortrait";
import { dataFilm } from "../data-film/data-film-dashboard";
import GenreDropdown from "../../component/GenreDropdown";
import Navbar from "../../component/Navbar";
import Footer from "../../component/Footer";

export default function Film() {
  return (
    <div
      className="dashboard-layout"
      style={{ minHeight: "100vh", backgroundColor: "#181a1c" }}
    >
      {/* PANGGIL NAVBAR & NYALAKAN MENU FILM */}
      <Navbar menuAktif="film" />

      {/* KONTEN HALAMAN FILM */}
      <div style={{ padding: "40px 50px" }}>
        <h2 style={{ color: "white", marginBottom: "20px" }}>Daftar Film</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
          {dataFilm.map((film, index) => (
            <div key={index}>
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
      <div style={{ marginTop: "50px" }}>
        <Footer />
      </div>
    </div>
  );
}
