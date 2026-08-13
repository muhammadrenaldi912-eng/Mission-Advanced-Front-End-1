import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./pembayaran.css";
import { updateUserPremium } from "../../services/api/userService";
import { showToast } from "../../component/Toast";
import Navbar from "../../component/navbar";
import Footer from "../../component/footer";

import visaIcon from "../../assets/svg-global/icon-visa.svg"
import masterCard from "../../assets/svg-global/icon-mastercard.svg";
import americanExpress from"../../assets/svg-global/icon-american-express.svg"
import iconSalin from "../../assets/svg-global/icon-salin.svg";
export default function Pembayaran() {
  const navigate = useNavigate();

  const [metode, setMetode] = useState("bca");
  const [step, setStep] = useState(1);


  const [timeLeft, setTimeLeft] = useState(900);

  useEffect(() => {
    let timer;
    if (step === 2 && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, timeLeft]);


  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600)
      .toString()
      .padStart(2, "0");
    const m = Math.floor((seconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return { h, m, s };
  };

  const { h, m, s } = formatTime(timeLeft);


  const handleCopy = () => {
    navigator.clipboard.writeText("3820109XPW");
    alert("Kode Pembayaran berhasil disalin!");
  };

  const handleCekStatusSukses = async () => {
    // Simpan ke localStorage (backward compatibility)
    localStorage.setItem("status_premium", "aktif");

    // Kirim PUT request ke API untuk update status premium
    const userId = localStorage.getItem("user_id") || "1";
    try {
      await updateUserPremium(userId, true);
      console.log("✅ Status premium berhasil diperbarui di API.");
      showToast("Pembayaran berhasil! Akunmu sekarang Premium 🎉", "success");
    } catch (err) {
      console.warn("⚠️ Gagal update premium ke API, tapi status lokal tetap aktif.", err.message);
      showToast("Premium aktif secara lokal. Sinkronisasi server tertunda.", "info");
    }

    navigate("/menuProfile");
  };

  return (
    <div className="dashboard-layout payment-page">
      <Navbar />

      <div className="payment-container">

        {step === 2 && (
          <div className="countdown-banner">
            <p>Lakukan Pembayaran Sebelum</p>
            <div className="countdown-timer">
              <div className="time-box">
                <strong>{h}</strong> Jam
              </div>
              <span>:</span>
              <div className="time-box">
                <strong>{m}</strong> Menit
              </div>
              <span>:</span>
              <div className="time-box">
                <strong>{s}</strong> Detik
              </div>
            </div>
          </div>
        )}

        <h2 className="payment-page-title">Ringkasan Pembayaran</h2>

        <div className="payment-content">

          <div className="payment-left">
            <div className="pricing-card selected-card">
              <div className="badge-paket">Individual</div>

              <div className="pricing-info">
                <p className="harga-teks">
                  Mulai dari <strong>Rp49.999</strong>/bulan
                </p>
                <p className="akun-teks">1 Akun</p>
              </div>

              <ul className="fitur-list">
                <li>
                  <span className="check-icon">✓</span> Tidak ada iklan
                </li>
                <li>
                  <span className="check-icon">✓</span> Kualitas 720p
                </li>
                <li>
                  <span className="check-icon">✓</span> Download konten pilihan
                </li>
              </ul>

              <div className="card-footer">
                <div className="dummy-button">Langganan</div>
                <p className="snk-teks">Syarat dan Ketentuan Berlaku</p>
              </div>
            </div>
          </div>


          <div className="payment-right">
            {step === 1 ? (

              <>
                <div className="payment-section">
                  <h3 className="section-label">Metode Pembayaran</h3>
                  <div className="metode-grid">
                    <div
                      className={`metode-box ${metode === "kartu" ? "active" : ""}`}
                      onClick={() => setMetode("kartu")}
                    >
                      <div className="radio-circle">
                        {metode === "kartu" && (
                          <div className="radio-dot"></div>
                        )}
                      </div>
                      <span className="metode-icons">
                        <img src={visaIcon} alt="Visa" />
                        <img src={masterCard} alt="Mastercard" />
                        <img src={americanExpress} alt="Amex" />
                      </span>
                      <span>Kartu Debit/Kredit</span>
                    </div>
                    <div
                      className={`metode-box ${metode === "bca" ? "active" : ""}`}
                      onClick={() => setMetode("bca")}
                    >
                      <div className="radio-circle">
                        {metode === "bca" && <div className="radio-dot"></div>}
                      </div>
                      <span
                        className="metode-icons"
                        style={{ color: "#0066AE", fontWeight: "bold" }}
                      >
                        BCA
                      </span>
                      <span>BCA Virtual Account</span>
                    </div>
                  </div>
                </div>

                <div className="payment-section">
                  <h3 className="section-label">Kode Voucher (Jika ada)</h3>
                  <div className="voucher-input-group">
                    <input type="text" placeholder="Masukkan kode voucher" />
                    <button className="btn-gunakan">Gunakan</button>
                  </div>
                </div>

                <div className="payment-section summary-section">
                  <div className="section-total">
                    <h3 className="section-label">Ringkasan Transaksi</h3>
                    <div className="sumary-container">
                      <div className="summary-row">
                        <span>Paket Premium Individual</span>
                        <span>Rp49.000</span>
                      </div>
                      <div className="summary-row">
                        <span>Biaya Admin</span>
                        <span>Rp3.000</span>
                      </div>
                    </div>
                    <div className="summary-row total-row">
                      <span>Total Pembayaran</span>
                      <span>Rp52.000</span>
                    </div>
                  </div>
                </div>


                <button className="btn-bayar" onClick={() => setStep(2)}>
                  Bayar
                </button>
              </>
            ) : (

              <>
                <div className="payment-section">
                  <h3 className="section-label">Metode Pembayaran</h3>
                  <div
                    className="metode-box active"
                    style={{ cursor: "default" }}
                  >
                    <div className="radio-circle">
                      <div className="radio-dot"></div>
                    </div>
                    <span
                      className="metode-icons"
                      style={{ color: "#0066AE", fontWeight: "bold" }}
                    >
                      BCA
                    </span>
                    <span>BCA Virtual Account</span>
                  </div>

                  <div className="payment-details-info">
                    <div className="info-row">
                      <span>Tanggal Pembelian</span>
                      <span>06 Juni 2023</span>
                    </div>
                    <div className="info-row">
                      <span>Kode Pembayaran</span>
                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          alignItems: "center",
                        }}
                      >
                        <strong>3820109XPW</strong>
                        <span
                          style={{ cursor: "pointer" }}
                          onClick={handleCopy}
                        >
                         <img src={iconSalin}/>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="payment-section summary-section"
                  style={{
                    borderBottom: "1px solid #333",
                    paddingBottom: "20px",
                  }}
                >
                  <h3 className="section-label">Ringkasan Transaksi</h3>
                  <div className="summary-row">
                    <span>Paket Premium Individual</span>
                    <span>Rp49.000</span>
                  </div>
                  <div className="summary-row">
                    <span>Biaya Admin</span>
                    <span>Rp3.000</span>
                  </div>
                  <div className="summary-row total-row">
                    <span>Total Pembayaran</span>
                    <span>Rp52.000</span>
                  </div>
                </div>

                <div className="payment-section instruksi-section">
                  <h3 className="section-label">Tata Cara Pembayaran</h3>
                  <ol className="instruksi-list">
                    <li>
                      Buka aplikasi BCA Mobile Banking atau akses BCA Internet
                      Banking.
                    </li>
                    <li>Login ke akun Anda.</li>
                    <li>Pilih menu "Transfer" atau "Pembayaran".</li>
                    <li>
                      Pilih opsi "Virtual Account" atau "Virtual Account
                      Number".
                    </li>
                    <li>
                      Masukkan nomor virtual account dan jumlah pembayaran, lalu
                      konfirmasikan pembayaran.
                    </li>
                  </ol>
                </div>


                <button className="btn-bayar" onClick={handleCekStatusSukses}>
                  Bayar
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
