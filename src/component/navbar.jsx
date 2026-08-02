import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

// Perhatikan: Jalurnya sekarang "../assets" karena file ini ada di dalam folder component
import logoChild from "../assets/svg-global/logo-child.svg";
import iconProfile from "../assets/icon-dashboard/icon-profile.png";
import arrowUp from "../assets/svg-global/arrow-up.svg";
import arrowDown from "../assets/svg-global/arrow-down.svg";
import profilIcon from "../assets/svg-global/profil-icon.svg";
import starIcon from "../assets/svg-global/star-icon.svg";
import logoutIcon from "../assets/svg-global/logout-icon.svg";

// KITA BUAT PROPS BERNAMA "menuAktif"
export default function Navbar({ menuAktif }) {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  return (
    <nav className="container-nav">
      <div className="nav-left">
        <img
          src={logoChild}
          className="logochild"
          alt="logo"
          onClick={() => navigate("/dashboard")}
          style={{ cursor: "pointer" }}
        />
        <div className="menu-nav">
          {/* Kalau props menuAktif isinya "series", tebalkan dan putihkan hurufnya! */}
          <span
            className="nav-link-text"
            onClick={() => navigate("/series")}
            style={{
              cursor: "pointer",
              fontWeight: menuAktif === "series" ? "bold" : "normal",
              color: menuAktif === "series" ? "white" : "#9CA3AF",
            }}
          >
            Series
          </span>
          <span
            className="nav-link-text"
            onClick={() => navigate("/film")}
            style={{
              cursor: "pointer",
              fontWeight: menuAktif === "film" ? "bold" : "normal",
              color: menuAktif === "film" ? "white" : "#9CA3AF",
            }}
          >
            Film
          </span>
          <span
            className="nav-link-text"
            onClick={() => navigate("/daftar-saya")}
            style={{
              cursor: "pointer",
              fontWeight: menuAktif === "daftarsaya" ? "bold" : "normal",
              color: menuAktif === "daftarsaya" ? "white" : "#9CA3AF",
            }}
          >
            Daftar Saya
          </span>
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
  );
}
