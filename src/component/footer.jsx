import logoChild from "../assets/svg-global/logo-child.svg";

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-left">
        <img src={logoChild} alt="Chill Logo" className="footer-logo" />
        <p className="footer-copyright">@2023 Chill All Rights Reserved.</p>
      </div>
      <div className="footer-middle">
        <h4>Genre</h4>
        <div className="genre-grid">
          <div className="genre-column">
            <span>Aksi</span>
            <span>Anak-anak</span>
            <span>Anime</span>
            <span>Britania</span>
          </div>
          <div className="genre-column">
            <span>Drama</span>
            <span>Fantasi Ilmiah & Fantasi</span>
            <span>Kejahatan</span>
            <span>KDrama</span>
          </div>
          <div className="genre-column">
            <span>Komedi</span>
            <span>Petualangan</span>
            <span>Perang</span>
            <span>Romantis</span>
          </div>
          <div className="genre-column">
            <span>Sains & Alam</span>
            <span>Thriller</span>
          </div>
        </div>
      </div>
      <div className="footer-right">
        <h4>Bantuan</h4>
        <div className="bantuan-list">
          <span>FAQ</span>
          <span>Kontak Kami</span>
          <span>Privasi</span>
          <span>Syarat & Ketentuan</span>
        </div>
      </div>
    </footer>
  );
}
