import "./CardLandscape.css";

export default function CardLandscape({ gambar, judul, rating, epesodebaru, top10}) {
  return (
    <div className="card-container">
      <div className="wadah-landscape">
        <img src={gambar} alt={judul} className="foto-landscape" />

        {epesodebaru && <div className="epesode-baru">Epesode Baru</div>}

        {top10 && <div className="top10">Top 10</div>}
        <div className="info-landscape">
       
          <span className="judul-landscape">{judul}</span>
          <span className="rating-landscape">⭐ {rating}/4.5</span>
        </div>
      </div>
    </div>
  );
}
