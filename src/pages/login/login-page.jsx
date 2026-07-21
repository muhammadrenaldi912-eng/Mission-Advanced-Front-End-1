import "./login.css";
import logoChild from "../../assets/svg-global/logo-child.svg";
import iconGogle from "../../assets/img-foto-login-reg/logo-google.png";
import EyeOpen from "../../assets/svg-global/eye-open.svg";
import EyeClosed from "../../assets/svg-global/eye-closed.svg";
import { useState } from "react";

import { NavLink, useNavigate } from "react-router-dom";

function Index() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const dataLogin = {
      username: username,
      password: password,
    };

    console.log("Data Login dikirim ke Backend:", dataLogin);
    alert("Berhasil! Data login siap dikirim.");
    navigate("/dashboard");
  };

  return (
    <div className="bg-login">
      <main>
        <div className="container">
          <img src={logoChild} alt="Logo Utama" className="logo-child" />

          <div className="text-masuk">
            <h3>Masuk</h3>
            <p>Selamat datang kembali</p>
          </div>

          <div className="wraper-input">
            <div className="form-login">
              <label>Username</label>
              <input
                type="text"
                placeholder="Masukan username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="form-login">
              <label>Pasword</label>

              <div className="input-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukan password"
                  name="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <img
                  src={showPassword ? EyeClosed : EyeOpen}
                  className="eye-icon"
                  onClick={togglePassword}
                  alt="Lihat Password"
                />
              </div>
            </div>
          </div>

          <div className="form-daftar">
            <div className="a-daftar">
              <span>Belum punya akun?</span>
              <NavLink to="/register">Daftar</NavLink>
            </div>

            <div className="link-lupa-sandi">
              <a href="#">Lupa kata sandi?</a>
            </div>
          </div>

          <button className="btn-masuk" type="submit" onClick={handleLogin}>
            Masuk
          </button>

          <p className="text-atau">Atau</p>

          <button className="btn-google">
            <img src={iconGogle} alt="google" className="logo-gogle" />
            <span>Masuk dengan Google</span>
          </button>
        </div>
      </main>
    </div>
  );
}

export default Index;
