// useMelanjutkanTonton Hook — Manage "Continue Watching" feature via localStorage
// Played films are moved to the first position (index 0)
// Uses getLandscapeImage helper to map portrait images to landscape versions

import { useState, useEffect } from "react";
import { getLandscapeImage } from "../utils/getImageMapping";

export default function useMelanjutkanTonton(dataDefault = []) {

  const [listTonton, setListTonton] = useState(() => {
    try {
      const tersimpan = localStorage.getItem("melanjutkanTonton");
      return tersimpan ? JSON.parse(tersimpan) : dataDefault;
    } catch (error) {
      console.error("❌ Failed to read 'melanjutkanTonton' from localStorage:", error);
      return dataDefault;
    }
  });


  useEffect(() => {
    try {
      localStorage.setItem("melanjutkanTonton", JSON.stringify(listTonton));
    } catch (error) {
      console.error("❌ Failed to save 'melanjutkanTonton' to localStorage:", error);
    }
  }, [listTonton]);


  const handlePlayFilm = (filmDipilih) => {
    if (!filmDipilih || !filmDipilih.judul) return;

    // Cari gambar landscape via helper — fallback ke gambar portrait asli
    const gambarLandscape = getLandscapeImage(filmDipilih.judul) || filmDipilih.gambar;

    // Buat object film baru dengan properti gambarLandscape
    const filmDenganLandscape = {
      ...filmDipilih,
      gambarLandscape,
    };

    setListTonton((prevList) => {

      const indexAda = prevList.findIndex(
        (item) => item.judul?.toLowerCase() === filmDipilih.judul?.toLowerCase()
      );

      if (indexAda !== -1) {

        const updateList = [...prevList];
        const [filmAktif] = updateList.splice(indexAda, 1);
        // Perbarui gambarLandscape pada film yang sudah ada
        return [{ ...filmAktif, gambarLandscape }, ...updateList];
      } else {

        return [filmDenganLandscape, ...prevList];
      }
    });
  };

  return {
    listTonton,
    handlePlayFilm,
  };
}
