import "./dashboard.css";
import { useState } from "react";
import { NavLink } from "react-router-dom";

// Import Assets
import logoChild from "../../assets/svg-global/logo-child.svg";
import iconProfile from "../../assets/icon-dashboard/icon-profile.png";
import arrowUp from "../../assets/svg-global/arrow-up.svg";
import arrowDown from "../../assets/svg-global/arrow-down.svg";
import profilIcon from "../../assets/svg-global/profil-icon.svg";
import starIcon from "../../assets/svg-global/star-icon.svg";
import logoutIcon from "../../assets/svg-global/logout-icon.svg";
import topFilm from "../../assets/img-dasboar-film/D1-duty-after-school.png";
import iconS from "../../assets/svg-global/icon-selengkapnya.svg";
import speakerAtive from"../../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from"../../assets/svg-global/speaker-nonaktive.svg";



function Dashboard() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      {/* --- NAVBAR --- */}
      <nav className="container-nav">
        {/* Kiri: Logo & Menu Utama */}
        <div className="nav-left">
          <img src={logoChild} className="logochild" alt="logo" />
          <div className="menu-nav">
            <span className="nav-link-text">Series</span>
            <span className="nav-link-text">Film</span>
            <span className="nav-link-text">Daftar Saya</span>
          </div>
        </div>

        <div className="profile-wrapper">
          <div
            className="profile-trigger"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
          >
            <img src={iconProfile} className="icon-profile" alt="profile" />
            <img
              src={isProfileOpen ? arrowUp : arrowDown}
              className="arrow-icon"
              alt="arrow"
            />
          </div>

          {isProfileOpen && (
            <div className="dropdown-menu">
              <NavLink to="/menuProfile" className="menu-item active">
                <img src={profilIcon} alt="profil" className="menu-icon" />
                <span>Profil Saya</span>
              </NavLink>

              <NavLink to="/menuPremium" className="menu-item">
                <img src={starIcon} alt="premium" className="menu-icon" />
                <span>Ubah Premium</span>
              </NavLink>

              <NavLink to="/" className="menu-item">
                <img src={logoutIcon} alt="logout" className="menu-icon" />
                <span>Keluar</span>
              </NavLink>
            </div>
          )}
        </div>
      </nav>

      <main>
        <div className="container-top">
          <img src={topFilm} alt="bg-film1" className="img-bg" />

        
          <div className="content-overlay">
            <h1>Duty After School</h1>
            <p>
              Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
              Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk siswa sekolah menengah. 
              Mereka pun segera menjadi pejuang garis depan dalam perang.
            </p>

            <div className="banner-actions">
              <button className="btn-mulai">Mulai</button>
              <button className="btn-selengkapnya">
                <img src={iconS} alt="info-icon" />
                Selengkapnya
              </button>
              <div className="badge-age">18+</div>
              <img src={speakerAtive}/>
          
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
