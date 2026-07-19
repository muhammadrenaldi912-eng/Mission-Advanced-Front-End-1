import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./pages/global.css";



import { BrowserRouter, Routes, Route } from "react-router-dom";




import Login from "./pages/login/login-page.jsx";
import Register from "./pages/register/register.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
      
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);

