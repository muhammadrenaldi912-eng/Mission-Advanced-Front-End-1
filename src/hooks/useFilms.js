// useFilms Hook — Fetch film data from API with local data fallback

import { useState, useEffect, useCallback } from "react";
import {
  getFilms,
  addFilm,
  updateFilm,
  deleteFilm,
} from "../services/api/filmService";

export default function useFilms(dataFallback = []) {
  const [films, setFilms] = useState(dataFallback);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch data from MockAPI
  const fetchFilms = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const dataApi = await getFilms();
      if (Array.isArray(dataApi) && dataApi.length > 0) {
        setFilms(dataApi);
      } else {
        // Use local data if API returns empty
        setFilms(dataFallback);
      }
    } catch (err) {
      console.warn(
        "⚠️ API offline/failed. Using local fallback data.",
        err.message,
      );
      setFilms(dataFallback);
      setError("Gagal memuat dari API. Menampilkan data cadangan.");
    } finally {
      setLoading(false);
    }
  }, [dataFallback]);


  useEffect(() => {
    let mounted = true;
    const init = async () => {
      // Wait for the next tick to avoid cascading renders warning
      await Promise.resolve();
      if (mounted) fetchFilms();
    };
    init();
    return () => {
      mounted = false;
    };
  }, [fetchFilms]);


  const createFilm = async (newFilmData) => {
    try {
      const created = await addFilm(newFilmData);
      setFilms((prev) => [created, ...prev]);
      return created;
    } catch (err) {
      console.error("Failed to add film:", err);
      throw err;
    }
  };


  const editFilm = async (id, updatedData) => {
    try {
      const updated = await updateFilm(id, updatedData);
      setFilms((prev) => prev.map((item) => (item.id === id ? updated : item)));
      return updated;
    } catch (err) {
      console.error("Failed to update film:", err);
      throw err;
    }
  };


  const removeFilm = async (id) => {
    try {
      await deleteFilm(id);
      setFilms((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Failed to delete film:", err);
      throw err;
    }
  };

  return {
    films,
    setFilms,
    loading,
    error,
    refreshFilms: fetchFilms,
    createFilm,
    editFilm,
    removeFilm,
  };
}
