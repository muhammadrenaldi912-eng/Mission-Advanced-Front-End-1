// getImageMapping.js — Helper utility untuk mapping judul film ke gambar landscape
// Mengembalikan path gambar landscape dari folder assets/Lanscape-foto/ berdasarkan judul

import dontLookUp from "../assets/Lanscape-foto/dont-look-up.png";
import allOfUsAreDead from "../assets/Lanscape-foto/all-off-us-are-dead.png";
import blueLock from "../assets/Lanscape-foto/blue-lock.png";
import aManCalledOtto from "../assets/Lanscape-foto/a-man-called-otto.png";
import suzume from "../assets/Lanscape-foto/suzume.png";
import jurassicWorld from "../assets/Lanscape-foto/jurassic-world.png";
import bigHero from "../assets/Lanscape-foto/big-hero6.png";
import sonic from "../assets/Lanscape-foto/sonic2.png";
import theTomorrowWar from "../assets/Lanscape-foto/the-tomorow-war.png";
import quantumania from "../assets/Lanscape-foto/quantumania.png";
import guardianOfTheGalaxy from "../assets/Lanscape-foto/guardian-of-the-galaxy.png";
import littleMermaid from "../assets/Lanscape-foto/Litle-mermaid.png";
import dutyAfterSchool from "../assets/Lanscape-foto/all-off-us-are-dead.png";
import missing from "../assets/Lanscape-foto/missing.png";
import baymax from "../assets/Lanscape-foto/baymax.png";
import myHeroAcademy from "../assets/Lanscape-foto/my-hero-academy.png";
import tedLasso from "../assets/Lanscape-foto/ted-lasso.png";
import spiderman from "../assets/Lanscape-foto/spiderman.png";
import dilan from "../assets/Lanscape-foto/dilan.png";
import megan from "../assets/Lanscape-foto/megan.png";
import avatar from "../assets/Lanscape-foto/avatar.png";
import aliceBorderland from "../assets/Lanscape-foto/alice-bordermanland.png";
import happiness from "../assets/Lanscape-foto/happines.png";
import theBatman from "../assets/Lanscape-foto/the-batman.png";
import blackAdam from "../assets/Lanscape-foto/black-adam.png";
import doctorStrange from "../assets/Lanscape-foto/doctor-strange.png";
import shazam from "../assets/Lanscape-foto/shazam.png";
import xfast from "../assets/Lanscape-foto/xfast.png";
import rio from "../assets/Lanscape-foto/rio.png";
import stuartLittle from "../assets/Lanscape-foto/stuart-little.png";
import koreaFilm from "../assets/Lanscape-foto/korea-film.png";
import theDevilAllTheTime from "../assets/Lanscape-foto/the-devil-all-the-time.png";

/**
 * Mapping judul film (lowercase) ke path gambar landscape.
 * Key menggunakan lowercase agar pencarian case-insensitive.
 */
const landscapeMap = {
  "don't look up": dontLookUp,
  "the batman": theBatman,
  "blue lock": blueLock,
  "a man called otto": aManCalledOtto,
  "suzume": suzume,
  "jurassic world": jurassicWorld,
  "big hero 6": bigHero,
  "sonic the hedgehog 2": sonic,
  "sonic 2": sonic,
  "all of us are dead": allOfUsAreDead,
  "the tomorrow war": theTomorrowWar,
  "the tomorow war": theTomorrowWar,
  "quantum mania": quantumania,
  "guardians of the galaxy": guardianOfTheGalaxy,
  "guardian of the galaxy": guardianOfTheGalaxy,
  "little mermaid": littleMermaid,
  "duty after school": dutyAfterSchool,
  "missing": missing,
  "baymax!": baymax,
  "bay max": baymax,
  "my hero academy": myHeroAcademy,
  "ted lasso": tedLasso,
  "spider man": spiderman,
  "dilan 1991": dilan,
  "megan": megan,
  "avatar: the way of water": avatar,
  "alice in borderland": aliceBorderland,
  "happiness": happiness,
  "my perfect stranger": koreaFilm,
  "black adam": blackAdam,
  "doctor strange": doctorStrange,
  "shazam": shazam,
  "x-fast": xfast,
  "rio": rio,
  "stuart little": stuartLittle,
  "the devil all the time": theDevilAllTheTime,
};


/**
 * Mendapatkan gambar landscape berdasarkan judul film.
 * Melakukan pencarian case-insensitive. Jika tidak ditemukan, mengembalikan null.
 *
 * @param {string} judul - Judul film yang dicari
 * @returns {string|null} Path gambar landscape atau null jika tidak ditemukan
 */
export function getLandscapeImage(judul) {
  if (!judul || typeof judul !== "string") return null;
  return landscapeMap[judul.toLowerCase().trim()] || null;
}

export default getLandscapeImage;
