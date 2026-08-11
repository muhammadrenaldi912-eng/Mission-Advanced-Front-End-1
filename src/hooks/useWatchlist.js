// useWatchlist Hook — Manage My List (Watchlist) via localStorage

import { useState, useEffect } from "react";

export default function useWatchlist() {

  const [daftarSaya, setDaftarSaya] = useState(() => {
    try {
      const tersimpan = localStorage.getItem("daftarSaya");
      return tersimpan ? JSON.parse(tersimpan) : [];
    } catch (error) {
      console.error("❌ Failed to read watchlist from localStorage:", error);
      return [];
    }
  });


  useEffect(() => {
    try {
      localStorage.setItem("daftarSaya", JSON.stringify(daftarSaya));
    } catch (error) {
      console.error("❌ Failed to save watchlist to localStorage:", error);
    }
  }, [daftarSaya]);


  const toggleWatchlist = (film) => {
    if (!film || !film.judul) return;

    setDaftarSaya((prevDaftar) => {

      const sudahAda = prevDaftar.some(
        (item) => item.judul?.toLowerCase() === film.judul?.toLowerCase()
      );

      if (sudahAda) {

        return prevDaftar.filter(
          (item) => item.judul?.toLowerCase() !== film.judul?.toLowerCase()
        );
      } else {

        return [...prevDaftar, film];
      }
    });
  };


  const isInWatchlist = (judul) => {
    if (!judul) return false;
    return daftarSaya.some(
      (item) => item.judul?.toLowerCase() === judul?.toLowerCase()
    );
  };


  const hapusDariWatchlist = (film) => {
    if (!film || !film.judul) return;
    setDaftarSaya((prevDaftar) =>
      prevDaftar.filter(
        (item) => item.judul?.toLowerCase() !== film.judul?.toLowerCase()
      )
    );
  };

  return {
    daftarSaya,
    toggleWatchlist,
    isInWatchlist,
    hapusDariWatchlist,
  };
}
