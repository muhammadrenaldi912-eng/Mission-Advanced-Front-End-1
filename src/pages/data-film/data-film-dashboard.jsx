import allOfUsAreDead1 from "../../assets/img-dasboar-film/all-of-use-are-dead.png";
import blueLock from "../../assets/img-dasboar-film/blue-lock-3.png";
import aManOttoCalledOtto from "../../assets/img-dasboar-film/a-man-called-T4.png";

import dontlookupLanscape from "../../assets/img-dasboar-film/dontlookupLanscape.png";

import Suzume from "../../assets/img-dasboar-film/suzume-t1.png";
import jurassikWorld from "../../assets/img-dasboar-film/jurassic-world-t2.png";
import bigHero from "../../assets/img-dasboar-film/big-hero-t4.png";
import Sonic from "../../assets/img-dasboar-film/sonic-2-t3.png";

import theTomorow from "../../assets/img-dasboar-film/the-tommorow-war-f1.png";
import quantuMania from "../../assets/img-dasboar-film/quantumania-f3.png";
import guardiansGalaxy from "../../assets/img-dasboar-film/guardiant-of-galaxy-f3.png";
import aManCalled from "../../assets/img-dasboar-film/a-man-called-otto-f4.png";
import littleMermaid from "../../assets/img-dasboar-film/little-mermaid-f5.png";


import dutyAfterSchool from "../../assets/img-dasboar-film/duty-after-school-b2.png";
import allOfUsAreDead from "../../assets/img-dasboar-film/all-of-us-are-dead-B4.png";
import missing from "../../assets/img-dasboar-film/missing-b5.png";


import bayMax from "../../assets/img-dasboar-film/baymax-portait.png";
import heroAcademi from "../../assets/img-dasboar-film/hero-academia-potrait.png";
import tedLasso from "../../assets/img-dasboar-film/ted-lasso-potrait.png";
import spiderMan from "../../assets/img-dasboar-film/spiderman-potrait.png";
import Dilan from "../../assets/img-dasboar-film/dilan-1991-potrait.png";
import Megan from "../../assets/img-dasboar-film/megan-potrait.png";

// Import portrait tambahan untuk melengkapi 7 item per baris
import blackAdam from "../../assets/img-dasboar-film/black-adam-(21).png";
import devilAllTime from "../../assets/img-dasboar-film/devil-all-time-(22).png";
import doctorStrange from "../../assets/img-dasboar-film/multiverse-pf-madness(19).png";
import xFast from "../../assets/img-dasboar-film/x-fast-may-(4).png";
import rio from "../../assets/img-dasboar-film/rio-(32).png";
import stuartLittle from "../../assets/img-dasboar-film/sturart-littel-(24).png";

export const dataFilm = [
  {
    id: 1,
    judul: "Don't Look Up",
    gambar: dontlookupLanscape,
    rating: "4.5",
    genre: ["Komedi", "Drama", "Sci-Fi"],
  },
  {
    id: 2,
    judul: "The Batman",
    gambar: allOfUsAreDead1,
    rating: "4.2",
    genre: ["Aksi", "Kriminal", "Thriller"],
  },
  {
    id: 3,
    judul: "Blue Lock",
    gambar: blueLock,
    rating: "4.6",
    genre: ["Animasi", "Aksi", "Drama"],
    epesodebaru: true,
  },
  {
    id: 4,
    judul: "A Man Called Otto",
    gambar: aManOttoCalledOtto,
    rating: "4.3",
    genre: ["Drama", "Komedi", "Romantis"],
  },
  {
    id: 5,
    judul: "Baymax!",
    gambar: bayMax,
    rating: "4.6",
    genre: ["Animasi", "Komedi", "Fantasi"],
    top10: true,
  },
  {
    id: 6,
    judul: "My Hero Academy",
    gambar: heroAcademi,
    rating: "4.7",
    genre: ["Animasi", "Aksi", "Fantasi"],
    epesodebaru: true,
  },
  {
    id: 7,
    judul: "Ted Lasso",
    gambar: tedLasso,
    rating: "4.9",
    genre: ["Komedi", "Drama", "Romantis"],
    top10: true,
  },
  {
    id: 8,
    judul: "Megan",
    gambar: Megan,
    rating: "4.3",
    genre: ["Horor", "Sci-Fi", "Thriller"],
    premium: true,
  },
];


export const dataTopRating = [
  {
    id: 1,
    judul: "Suzume",
    gambar: Suzume,
    rating: "4.9",
    genre: ["Animasi", "Fantasi", "Drama"],
    epesodebaru: true,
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
    judul: "Sonic The Hedgehog 2",
    gambar: Sonic,
    rating: "4.5",
    genre: ["Petualangan", "Komedi", "Animasi"],
  },
  {
    id: 4,
    judul: "All of Us Are Dead",
    gambar: allOfUsAreDead,
    rating: "4.7",
    genre: ["Horor", "Aksi", "Thriller"],
    epesodebaru: true,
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
    judul: "Spider Man",
    gambar: spiderMan,
    rating: "4.5",
    genre: ["Aksi", "Petualangan", "Sci-Fi"],
  },
];


export const dataTrending = [
  {
    id: 1,
    judul: "the Tomorrow War",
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
    genre: ["Sci-Fi", "Petualangan", "Komedi"],
    epesodebaru: true,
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
    judul: "little Mermaid",
    gambar: littleMermaid,
    rating: "4.0",
    genre: ["Fantasi", "Romantis", "Drama"],
    top10: true,
  },
  {
    id: 6,
    judul: "Doctor Strange",
    gambar: doctorStrange,
    rating: "4.6",
    genre: ["Aksi", "Fantasi", "Sci-Fi"],
    top10: true,
  },
  {
    id: 7,
    judul: "X-Fast",
    gambar: xFast,
    rating: "4.2",
    genre: ["Aksi", "Thriller", "Kriminal"],
  },
];


export const dataRilisBaru = [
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
    judul: "little Mermaid",
    gambar: littleMermaid,
    rating: "4.2",
    genre: ["Fantasi", "Romantis", "Drama"],
    epesodebaru: true,
  },
  {
    id: 3,
    judul: "Big Hero 6",
    gambar: bigHero,
    rating: "4.6",
    genre: ["Animasi", "Komedi", "Petualangan"],
    top10: true,
  },
  {
    id: 4,
    judul: "All of Us Are Dead",
    gambar: allOfUsAreDead,
    rating: "4.8",
    genre: ["Horor", "Aksi", "Thriller"],
    epesodebaru: true,
  },
  {
    id: 5,
    judul: "Missing",
    gambar: missing,
    rating: "4.4",
    genre: ["Misteri", "Thriller", "Drama"],
    top10: true,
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


export const datadaftarSaya = [
  {
    id: 1,
    judul: "All of Us Are Dead",
    gambar: allOfUsAreDead,
    rating: "4.8",
    genre: ["Horor", "Aksi", "Thriller"],
    epesodebaru: true,
  },
  {
    id: 2,
    judul: "Baymax!",
    gambar: bayMax,
    rating: "4.6",
    genre: ["Animasi", "Komedi", "Fantasi"],
  },
  {
    id: 3,
    judul: "My Hero Academy",
    gambar: heroAcademi,
    rating: "4.7",
    genre: ["Animasi", "Aksi", "Fantasi"],
    epesodebaru: true,
  },
  {
    id: 4,
    judul: "Blue Lock",
    gambar: blueLock,
    rating: "4.6",
    genre: ["Animasi", "Aksi", "Drama"],
    epesodebaru: true,
  },
  {
    id: 5,
    judul: "Ted Lasso",
    gambar: tedLasso,
    rating: "4.9",
    genre: ["Komedi", "Drama", "Romantis"],
    top10: true,
    epesodebaru: true,
  },
  {
    id: 6,
    judul: "Duty After School",
    gambar: dutyAfterSchool,
    rating: "4.7",
    genre: ["Aksi", "Horor", "Drama"],
    top10: true,
    epesodebaru: true,
  },
  {
    id: 7,
    judul: "Suzume",
    gambar: Suzume,
    rating: "4.9",
    genre: ["Animasi", "Fantasi", "Drama"],
    top10: true,
  },
  {
    id: 8,
    judul: "Guardian Of The Galaxy",
    gambar: guardiansGalaxy,
    rating: "4.8",
    genre: ["Sci-Fi", "Petualangan", "Komedi"],
    top10: true,
  },
  {
    id: 9,
    judul: "Spider Man",
    gambar: spiderMan,
    rating: "4.5",
    genre: ["Aksi", "Petualangan", "Sci-Fi"],
  },
  {
    id: 10,
    judul: "Sonic 2",
    gambar: Sonic,
    rating: "4.4",
    genre: ["Petualangan", "Komedi", "Animasi"],
  },
  {
    id: 11,
    judul: "Megan",
    gambar: Megan,
    rating: "4.3",
    genre: ["Horor", "Sci-Fi", "Thriller"],
  },
  {
    id: 12,
    judul: "Dilan 1991",
    gambar: Dilan,
    rating: "4.5",
    genre: ["Romantis", "Drama", "Komedi"],
  },
];

export const pageProfil = [
  {
    id: 1,
    judul: "All Of Us Dead",
    gambar: allOfUsAreDead,
    rating: "4.8",
    genre: ["Horor", "Aksi", "Thriller"],
    epesodebaru: true,
  },
  {
    id: 2,
    judul: "Bay Max",
    gambar: bayMax,
    rating: "4.6",
    genre: ["Animasi", "Komedi", "Fantasi"],
    epesodebaru: true,
  },
  {
    id: 3,
    judul: "My Hero Academy",
    gambar: heroAcademi,
    rating: "4.7",
    genre: ["Animasi", "Aksi", "Fantasi"],
    epesodebaru: true,
  },
  {
    id: 4,
    judul: "Blue Lock",
    gambar: blueLock,
    rating: "4.6",
    genre: ["Animasi", "Aksi", "Drama"],
    epesodebaru: true,
  },
  {
    id: 5,
    judul: "Ted Lasso",
    gambar: tedLasso,
    rating: "4.9",
    genre: ["Komedi", "Drama", "Romantis"],
    epesodebaru: true,
  },
  {
    id: 6,
    judul: "Duty After School",
    gambar: dutyAfterSchool,
    rating: "4.7",
    genre: ["Aksi", "Horor", "Drama"],
    epesodebaru: true,
  },
];
