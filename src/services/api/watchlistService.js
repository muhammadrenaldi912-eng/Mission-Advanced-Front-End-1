// Watchlist Service — API CRUD functions (GET, POST, DELETE)

import apiClient from "./axiosInstance";


export const getWatchlist = async () => {
  try {
    const response = await apiClient.get("/watchlist");
    return response.data;
  } catch (error) {
    console.error("❌ Gagal mengambil daftar watchlist:", error.message);
    throw error;
  }
};


export const addToWatchlist = async (filmData) => {
  try {
    const response = await apiClient.post("/watchlist", filmData);
    console.log("✅ Berhasil menambahkan ke watchlist:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Gagal menambahkan ke watchlist:", error.message);
    throw error;
  }
};


export const removeFromWatchlist = async (id) => {
  try {
    const response = await apiClient.delete(`/watchlist/${id}`);
    console.log(`✅ Berhasil menghapus dari watchlist (ID: ${id})`);
    return response.data;
  } catch (error) {
    console.error(`❌ Gagal menghapus dari watchlist (ID: ${id}):`, error.message);
    throw error;
  }
};
