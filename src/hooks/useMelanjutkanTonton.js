// useMelanjutkanTonton Hook — Manage "Continue Watching" feature via localStorage
// Played films are moved to the first position (index 0)

import { useState, useEffect } from "react";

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

    setListTonton((prevList) => {

      const indexAda = prevList.findIndex(
        (item) => item.judul?.toLowerCase() === filmDipilih.judul?.toLowerCase()
      );

      if (indexAda !== -1) {

        const updateList = [...prevList];
        const [filmAktif] = updateList.splice(indexAda, 1);
        return [filmAktif, ...updateList];
      } else {

        return [filmDipilih, ...prevList];
      }
    });
  };

  return {
    listTonton,
    handlePlayFilm,
  };
}
