import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./pages/global.css";
import App from "./pages/login/login-page.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
