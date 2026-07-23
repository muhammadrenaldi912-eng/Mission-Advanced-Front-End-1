import "./CardFilm.css";

// 1. Tambahkan { gambar, judul, rating } di sini. Ini disebut "Props"
export default function CardFilm({ gambar, judul, rating }) {
  return (
    <div className="wadah-kartu">
      {/* 2. Ganti link foto mati dengan variabel {gambar} */}
      <img src={gambar} alt={judul} className="foto-film" />

      <div className="lapisan-teks">
        {/* 3. Ganti teks mati dengan variabel {judul} */}
        <h3 className="judul-film">{judul}</h3>

        <div className="rating-film">
          <span className="ikon-bintang">★</span>
          {/* 4. Ganti angka mati dengan variabel {rating} */}
          <span className="angka-rating">{rating}/5</span>
        </div>
      </div>
    </div>
  );
}
