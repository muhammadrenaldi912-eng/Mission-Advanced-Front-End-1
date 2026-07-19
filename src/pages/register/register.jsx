import "../global.css";
import "./register.css";
import logoChild from "../../assets/svg-global/logo-child.svg";
import iconGogle from "../../assets/img-foto-login-reg/logo-google.png";
import EyeOpen from "../../assets/svg-global/eye-open.svg";
import EyeClosed from "../../assets/svg-global/eye-closed.svg";
import { useState } from "react";
import { NavLink } from "react-router-dom";






function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const toggleConfirmPassword = () => {
  setShowConfirmPassword(!showConfirmPassword);
};

// 👇 INI WADAH BARU YANG KAMU PASTE DI BARIS 25 👇
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");




const handleRegister = (e) => {
  e.preventDefault();

  
  if (password !== confirmPassword) {
    alert("Pendaftaran Gagal: Konfirmasi Password tidak sama!");
    return;
  }

  const dataKirim = {
    username: username,
    password: password,
  };

  console.log("Data yang siap dikirim ke API Backend:", dataKirim);
  alert("Berhasil! Data sudah siap dikirim ke Backend.");
};




return (
  <div>
    <main>
      <div className="container-daftar">
        <img src={logoChild} alt="Logo Utama" className="logo-child" />
        <div className="text-masuk">
          <h3>Daftar</h3>
          <p>Selamat datang!</p>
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
            <label>Password</label>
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

          <div className="form-login">
            <label>Konfirmasi Kata Sandi</label>
            <div className="input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Konfirmasi Password"
                name="confirmPassword"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <img
                src={showConfirmPassword ? EyeClosed : EyeOpen}
                className="eye-icon"
                onClick={toggleConfirmPassword}
                alt="Lihat Konfirmasi"
              />
            </div>
          </div>
        </div>
        <div className="form-daftar">
          <div className="a-daftar">
            <span>Sudah punya akun?</span>
            <NavLink to="/">Masuk</NavLink>
          </div>
        </div>
        <button className="btn-masuk" type="submit" onClick={handleRegister}>
          Daftar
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

export default Register;
