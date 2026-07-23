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
import speakerAtive from "../../assets/svg-global/speaker-aktive.svg";
import nonAktiveSpeaker from "../../assets/svg-global/speaker-nonaktive.svg";

//daftar film
import DontLockMe from "../../assets/img-dasboar-film/dont-look-up-1.png";
import theBatman from "../../assets/img-dasboar-film/the-batman-T1.png";
import blueLock from "../../assets/img-dasboar-film/blue-lock-3.png";
import aManOttoCalledOtto from "../../assets/img-dasboar-film/a-man-called-T4.png";
//TOP RANTING ..//
import Suzume from "../../assets/img-dasboar-film/suzume-t1.png";
import jurassikWorlf from "../../assets/img-dasboar-film/jurassic-world-t2.png";
import bigHero from "../../assets/img-dasboar-film/big-hero-t4.png";
import Sonic from "../../assets/img-dasboar-film/sonic-2-t3.png";
//TOP TRENDING //
import theTomorow from "../../assets/img-dasboar-film/the-tommorow-war-f1.png";
import quantuMania from "../../assets/img-dasboar-film/quantumania-f3.png";
import guardiansGalaxy from "../../assets/img-dasboar-film/guardiant-of-galaxy-f3.png";
import aManCalled from "../../assets/img-dasboar-film/a-man-called-otto-f4.png";
import litleMermaid from "../../assets/img-dasboar-film/little-mermaid-f5.png";

// RILIS BARU //
import dutyAfterSchool from "../../assets/img-dasboar-film/duty-after-school-b2.png";
import allOfUsAreDead from "../../assets/img-dasboar-film/all-of-us-are-dead-B4.png";
import missing from "../../assets/img-dasboar-film/missing-b5.png";

function Dashboard() {




  
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <div className="dashboard-layout">
      <nav className="container-nav">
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
              Departemen Pertahanan mulai merekrut lebih banyak tentara,
              termasuk siswa sekolah menengah. Mereka pun segera menjadi pejuang
              garis depan dalam perang.
            </p>

            <div className="banner-actions">
              <button className="btn-mulai">Mulai</button>
              <button className="btn-selengkapnya">
                <img src={iconS} alt="info-icon" />
                Selengkapnya
              </button>
              <div className="badge-age">18+</div>

              <img
                src={isMuted ? nonAktiveSpeaker : speakerAtive}
                alt="toggle-volume"
                onClick={() => setIsMuted(!isMuted)}
                style={{ cursor: "pointer" }}
              />
            </div>
          </div>
          <div className="container-riwayat-film">
            <div className="riwayat-film">
              <p>Melanjutkan Tonton Film</p>
            </div>
            <div className="card-film">
              <img src={DontLockMe}></img>
              <img src={theBatman}></img>
              <img src={blueLock}></img>
              <img src={aManOttoCalledOtto}></img>
            </div>
          </div>

          <div className="container-top-ranting">
            <span>Top Rating Film dan Series Hari ini</span>
            <div className="top-rantin-card">
              <img src={Suzume}></img>
              <img src={jurassikWorlf}></img>
              <img src={Sonic}></img>
              <img src={theBatman}></img>
              <img src={bigHero}></img>
            </div>
          </div>

          <div className="film-trending"><p>dasa</p></div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
