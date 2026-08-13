// useWatchlist Hook — Manage My List (Watchlist) via MockAPI (GET, POST, DELETE)
// Includes toast notifications for user feedback

import { useState, useEffect, useCallback } from "react";
import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} from "../services/api/watchlistService";
import { showToast } from "../component/Toast";

export default function useWatchlist() {

  const [daftarSaya, setDaftarSaya] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);


  // Fetch watchlist from API on mount
  const fetchWatchlist = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWatchlist();
      if (Array.isArray(data)) {
        setDaftarSaya(data);
      }
    } catch (err) {
      console.warn("⚠️ Gagal memuat watchlist dari API:", err.message);
      setError("Gagal memuat Daftar Saya dari server.");
    } finally {
      setLoading(false);
    }
  }, []);


  useEffect(() => {
    fetchWatchlist();
  }, [fetchWatchlist]);


  // Toggle watchlist: add if not exists, remove if exists
  const toggleWatchlist = async (film) => {
    if (!film || !film.judul) return;

    const existing = daftarSaya.find(
      (item) => item.judul?.toLowerCase() === film.judul?.toLowerCase()
    );

    if (existing) {
      // Remove from watchlist (DELETE)
      try {
        await removeFromWatchlist(existing.id);
        setDaftarSaya((prev) =>
          prev.filter((item) => item.id !== existing.id)
        );
        showToast(`"${film.judul}" dihapus dari Daftar Saya`, "info");
      } catch (err) {
        console.error("❌ Gagal menghapus dari watchlist:", err.message);
        showToast("Gagal menghapus dari Daftar Saya", "error");
      }
    } else {
      // Add to watchlist (POST)
      try {
        const payload = {
          judul: film.judul,
          gambar: film.gambar || "",
          rating: film.rating || "0",
          genre: film.genre || "",
          epesodebaru: film.epesodebaru || false,
          top10: film.top10 || false,
          premium: film.premium || false,
        };
        const created = await addToWatchlist(payload);
        setDaftarSaya((prev) => [...prev, created]);
        showToast(`"${film.judul}" ditambahkan ke Daftar Saya`, "success");
      } catch (err) {
        console.error("❌ Gagal menambahkan ke watchlist:", err.message);
        showToast("Gagal menambahkan ke Daftar Saya", "error");
      }
    }
  };


  // Check if a film is already in watchlist (by judul)
  const isInWatchlist = (judul) => {
    if (!judul) return false;
    return daftarSaya.some(
      (item) => item.judul?.toLowerCase() === judul?.toLowerCase()
    );
  };


  // Remove from watchlist (DELETE)
  const hapusDariWatchlist = async (film) => {
    if (!film || !film.judul) return;

    const existing = daftarSaya.find(
      (item) => item.judul?.toLowerCase() === film.judul?.toLowerCase()
    );

    if (existing) {
      try {
        await removeFromWatchlist(existing.id);
        setDaftarSaya((prev) =>
          prev.filter((item) => item.id !== existing.id)
        );
        showToast(`"${film.judul}" dihapus dari Daftar Saya`, "info");
      } catch (err) {
        console.error("❌ Gagal menghapus dari watchlist:", err.message);
        showToast("Gagal menghapus dari Daftar Saya", "error");
      }
    }
  };

  return {
    daftarSaya,
    loading,
    error,
    toggleWatchlist,
    isInWatchlist,
    hapusDariWatchlist,
    refreshWatchlist: fetchWatchlist,
  };
}
