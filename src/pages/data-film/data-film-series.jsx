// Static data for Series page


import aliceBorderLand from "../../assets/img-dasboar-film/lanscap-alice-borderland.png";
import myPerfectStranger from "../../assets/img-dasboar-film/myPerfect.png";
import allOfUsAreDead1 from "../../assets/img-dasboar-film/all-of-use-are-dead.png";
import tedLasso from "../../assets/img-dasboar-film/tedlasso.png";


import dutyAfterSchool from "../../assets/img-dasboar-film/duty-after-school-b2.png";
import allOfUsAreDead from "../../assets/img-dasboar-film/all-of-us-are-dead-B4.png";
import bigHero from "../../assets/img-dasboar-film/big-hero-t4.png";
import littleMermaid from "../../assets/img-dasboar-film/little-mermaid-f5.png";
import Missing from "../../assets/img-dasboar-film/missing-b5.png";


import Suzume from "../../assets/img-dasboar-film/suzume-t1.png";
import jurassikWorld from "../../assets/img-dasboar-film/jurassic-world-t2.png";
import Sonic from "../../assets/img-dasboar-film/sonic-2-t3.png";


import theTomorow from "../../assets/img-dasboar-film/the-tommorow-war-f1.png";
import quantuMania from "../../assets/img-dasboar-film/quantumania-f3.png";
import guardiansGalaxy from "../../assets/img-dasboar-film/guardiant-of-galaxy-f3.png";
import aManCalled from "../../assets/img-dasboar-film/a-man-called-otto-f4.png";

// Import portrait tambahan untuk melengkapi 7 item per baris
import blackAdam from "../../assets/img-dasboar-film/black-adam-(21).png";
import devilAllTime from "../../assets/img-dasboar-film/devil-all-time-(22).png";
import rio from "../../assets/img-dasboar-film/rio-(32).png";
import stuartLittle from "../../assets/img-dasboar-film/sturart-littel-(24).png";
import spiderMan from "../../assets/img-dasboar-film/spiderman-potrait.png";
import bayMax from "../../assets/img-dasboar-film/baymax-portait.png";
import heroAcademi from "../../assets/img-dasboar-film/hero-academia-potrait.png";
import Dilan from "../../assets/img-dasboar-film/dilan-1991-potrait.png";


export const dataSeriesLanjut = [
  {
    id: 1,
    judul: "Alice in Borderland",
    gambar: aliceBorderLand,
    rating: "4.5",
    genre: ["Thriller", "Aksi", "Misteri"],
    epesodebaru: true,
  },
  {
    id: 2,
    judul: "My Perfect Stranger",
    gambar: myPerfectStranger,
    rating: "4.7",
    genre: ["Romantis", "KDrama", "Misteri"],
    epesodebaru: true,
  },
  {
    id: 3,
    judul: "All Of Us Are Dead",
    gambar: allOfUsAreDead1,
    rating: "4.5",
    genre: ["Aksi", "Horor", "Thriller"],
    epesodebaru: true,
  },
  {
    id: 4,
    judul: "Ted Lasso",
    gambar: tedLasso,
    rating: "4.4",
    genre: ["Komedi", "Drama", "Romantis"],
    epesodebaru: true,
  },
];


export const dataSeriesPersembahan = [
  {
    id: 1,
    judul: "Little Mermaid",
    gambar: littleMermaid,
    rating: "4.0",
    genre: ["Fantasi", "Romantis", "Drama"],
    premium: true,
    top10: true,
  },
  {
    id: 2,
    judul: "Duty After School",
    gambar: dutyAfterSchool,
    rating: "4.7",
    genre: ["Aksi", "Horor", "Drama"],
    premium: true,
  },
  {
    id: 3,
    judul: "Big Hero 6",
    gambar: bigHero,
    rating: "4.6",
    genre: ["Animasi", "Komedi", "Petualangan"],
    premium: true,
  },
  {
    id: 4,
    judul: "All of Us Are Dead",
    gambar: allOfUsAreDead,
    rating: "4.8",
    genre: ["Aksi", "Horor", "Thriller"],
    premium: true,
  },
  {
    id: 5,
    judul: "Missing",
    gambar: Missing,
    rating: "4.4",
    genre: ["Misteri", "Thriller", "Kriminal"],
    premium: true,
  },
  {
    id: 6,
    judul: "Baymax!",
    gambar: bayMax,
    rating: "4.6",
    genre: ["Animasi", "Komedi", "Fantasi"],
    premium: true,
    top10: true,
  },
  {
    id: 7,
    judul: "Dilan 1991",
    gambar: Dilan,
    rating: "4.5",
    genre: ["Romantis", "Drama", "Komedi"],
    premium: true,
  },
];


export const dataTopRatingSeries = [
  {
    id: 1,
    judul: "Suzume",
    gambar: Suzume,
    rating: "4.9",
    genre: ["Animasi", "Fantasi", "Drama"],
    top10: true,
  },
  {
    id: 2,
    judul: "Jurassic World",
    gambar: jurassikWorld,
    rating: "4.3",
    genre: ["Aksi", "Sci-Fi", "Petualangan"],
  },
  {
    id: 3,
    judul: "Sonic 2",
    gambar: Sonic,
    rating: "4.5",
    genre: ["Petualangan", "Komedi", "Animasi"],
  },
  {
    id: 4,
    judul: "All of Us Are Dead",
    gambar: allOfUsAreDead,
    rating: "4.7",
    genre: ["Aksi", "Horor", "Thriller"],
    premium: true,
  },
  {
    id: 5,
    judul: "Big Hero 6",
    gambar: bigHero,
    rating: "4.6",
    genre: ["Animasi", "Komedi", "Petualangan"],
  },
  {
    id: 6,
    judul: "Black Adam",
    gambar: blackAdam,
    rating: "4.4",
    genre: ["Aksi", "Fantasi", "Sci-Fi"],
    top10: true,
  },
  {
    id: 7,
    judul: "My Hero Academy",
    gambar: heroAcademi,
    rating: "4.7",
    genre: ["Animasi", "Aksi", "Fantasi"],
    epesodebaru: true,
  },
];


export const dataSeriesTrending = [
  {
    id: 1,
    judul: "The Tomorrow War",
    gambar: theTomorow,
    rating: "4.4",
    genre: ["Aksi", "Sci-Fi", "Thriller"],
    top10: true,
  },
  {
    id: 2,
    judul: "Quantum Mania",
    gambar: quantuMania,
    rating: "4.1",
    genre: ["Aksi", "Petualangan", "Sci-Fi"],
    top10: true,
  },
  {
    id: 3,
    judul: "Guardians of the Galaxy",
    gambar: guardiansGalaxy,
    rating: "4.8",
    genre: ["Petualangan", "Sci-Fi", "Komedi"],
    top10: true,
  },
  {
    id: 4,
    judul: "A Man Called Otto",
    gambar: aManCalled,
    rating: "4.5",
    genre: ["Drama", "Komedi", "Romantis"],
    top10: true,
  },
  {
    id: 5,
    judul: "Little Mermaid",
    gambar: littleMermaid,
    rating: "4.0",
    genre: ["Fantasi", "Romantis", "Drama"],
    top10: true,
  },
  {
    id: 6,
    judul: "Spider Man",
    gambar: spiderMan,
    rating: "4.5",
    genre: ["Aksi", "Petualangan", "Sci-Fi"],
    top10: true,
  },
  {
    id: 7,
    judul: "The Devil All The Time",
    gambar: devilAllTime,
    rating: "4.3",
    genre: ["Thriller", "Drama", "Kriminal"],
  },
];


export const dataSeriesRilisBaru = [
  {
    id: 1,
    judul: "Duty After School",
    gambar: dutyAfterSchool,
    rating: "4.7",
    genre: ["Aksi", "Horor", "Drama"],
    epesodebaru: true,
  },
  {
    id: 2,
    judul: "Little Mermaid",
    gambar: littleMermaid,
    rating: "4.0",
    genre: ["Fantasi", "Romantis", "Drama"],
    top10: true,
  },
  {
    id: 3,
    judul: "Big Hero 6",
    gambar: bigHero,
    rating: "4.6",
    genre: ["Animasi", "Komedi", "Petualangan"],
  },
  {
    id: 4,
    judul: "All of Us Are Dead",
    gambar: allOfUsAreDead,
    rating: "4.8",
    genre: ["Aksi", "Horor", "Thriller"],
    epesodebaru: true,
  },
  {
    id: 5,
    judul: "Missing",
    gambar: Missing,
    rating: "4.4",
    genre: ["Misteri", "Thriller", "Kriminal"],
    premium: true,
  },
  {
    id: 6,
    judul: "Rio",
    gambar: rio,
    rating: "4.3",
    genre: ["Animasi", "Komedi", "Petualangan"],
  },
  {
    id: 7,
    judul: "Stuart Little",
    gambar: stuartLittle,
    rating: "4.1",
    genre: ["Komedi", "Fantasi", "Petualangan"],
  },
];


export const popUpFilm = [
  {
    id: 1,
    judul: "Quantum Mania",
    gambar: quantuMania,
    rating: "4.1",
    genre: ["Aksi", "Petualangan", "Sci-Fi"],
    top10: true,
  },
  {
    id: 2,
    judul: "The Tomorow",
    gambar: theTomorow,
    rating: "4.4",
    genre: ["Aksi", "Sci-Fi", "Thriller"],
    top10: true,
  },
  {
    id: 3,
    judul: "Big Hero 6",
    gambar: guardiansGalaxy,
    rating: "4.8",
    genre: ["Petualangan", "Sci-Fi", "Komedi"],
    top10: true,
  },
];
