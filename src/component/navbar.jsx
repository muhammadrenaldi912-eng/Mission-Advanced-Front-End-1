import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

import logoChild from "../assets/svg-global/logo-child.svg";
import iconProfile from "../assets/icon-dashboard/icon-profile.png";
import arrowUp from "../assets/svg-global/arrow-up.svg";
import arrowDown from "../assets/svg-global/arrow-down.svg";
import profilIcon from "../assets/svg-global/profil-icon.svg";
import starIcon from "../assets/svg-global/star-icon.svg";
import logoutIcon from "../assets/svg-global/logout-icon.svg";
import "./navbar.css";

export default function Navbar({ menuAktif }) {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [avatarNav, setAvatarNav] = useState(() => {
    const saved = localStorage.getItem("profil_foto");
    return saved && saved.trim() !== "" ? saved : iconProfile;
  });

  useEffect(() => {
    const tangkapFotoBaru = () => {
      const fotoBaru = localStorage.getItem("profil_foto");
      if (fotoBaru) {
        setAvatarNav(fotoBaru);
      }
    };

    window.addEventListener("avatarBerubah", tangkapFotoBaru);
    return () => {
      window.removeEventListener("avatarBerubah", tangkapFotoBaru);
    };
  }, []);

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
          <img
            src={avatarNav}
            className="icon-profile"
            alt="profile"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = iconProfile;
            }}
            style={{
              borderRadius: "50%",
              objectFit: "cover",
              width: "44px",
              height: "44px",
            }}
          />
          <img
            src={isProfileOpen ? arrowUp : arrowDown}
            className="arrow-icon"
            alt="arrow"
          />
        </div>
        
        {isProfileOpen && (
          <div className="dropdown-menu">
            

            <NavLink to="/menuProfile" className="menu-item">
              <img src={profilIcon} alt="profil" className="menu-icon" />
              <span style={{ 
                color: location.pathname === "/menuProfile" ? "#3b82f6" : "#e5e5e5" 
              }}>
                Profil Saya
              </span>
            </NavLink>
            

            <NavLink to="/menuPremium" className="menu-item">
              <img src={starIcon} alt="premium" className="menu-icon" />
              <span style={{ 
                color: location.pathname === "/menuPremium" ? "#3b82f6" : "#e5e5e5" 
              }}>
                Ubah Premium
              </span>
            </NavLink>
            
            <NavLink to="/" className="menu-item">
              <img src={logoutIcon} alt="logout" className="menu-icon" />
              <span style={{ color: "#e5e5e5" }}>Keluar</span>
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
}