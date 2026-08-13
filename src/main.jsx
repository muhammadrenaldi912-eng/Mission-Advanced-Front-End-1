import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./pages/global.css";
import Toast from "./component/Toast";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login/login-page.jsx";
import Register from "./pages/register/register.jsx";
import Dashboard from "./pages/dashboard/dashboard.jsx";
import MenuProfil from "./pages/menu-profil/menuProfil.jsx";
import MenuPremium from "./pages/menu-premium/menuPremium.jsx";
import DaftarSaya from "./pages/daftar-saya/daftar-saya.jsx";
import Film from "./pages/film/film.jsx";
import Series from "./pages/series/series.jsx";
import Pembayaran from "./pages/menu-Pembayaran/pembayaran";
import VideoPlayer from "./pages/video-player/VideoPlayer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/menuProfile" element={<MenuProfil />} />
        <Route path="/menuPremium" element={<MenuPremium />} />
        <Route path="/daftar-saya" element={<DaftarSaya />} />
        <Route path="/film" element={<Film />} />
        <Route path="/series" element={<Series />} />
        <Route path="/pembayaran" element={<Pembayaran />} />
        <Route path="/video-player" element={<VideoPlayer />} />
      </Routes>
      <Toast />
    </BrowserRouter>
  </StrictMode>,
);
