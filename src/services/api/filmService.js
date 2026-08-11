// Film Service — API CRUD functions (GET, POST, PUT, DELETE)

import apiClient from "./axiosInstance";


export const getFilms = async () => {
  try {
    const response = await apiClient.get("/films");
    return response.data;
  } catch (error) {
    console.error("❌ Gagal mengambil daftar film:", error.message);
    throw error;
  }
};


export const getFilmById = async (id) => {
  try {
    const response = await apiClient.get(`/films/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Gagal mengambil film ID ${id}:`, error.message);
    throw error;
  }
};


export const addFilm = async (filmBaru) => {
  try {
    const response = await apiClient.post("/films", filmBaru);
    console.log("✅ Berhasil menambahkan film:", response.data);
    return response.data;
  } catch (error) {
    console.error("❌ Gagal menambahkan film:", error.message);
    throw error;
  }
};


export const updateFilm = async (id, dataUpdate) => {
  try {
    const response = await apiClient.put(`/films/${id}`, dataUpdate);
    console.log(`✅ Berhasil memperbarui film ID ${id}:`, response.data);
    return response.data;
  } catch (error) {
    console.error(`❌ Gagal memperbarui film ID ${id}:`, error.message);
    throw error;
  }
};


export const deleteFilm = async (id) => {
  try {
    const response = await apiClient.delete(`/films/${id}`);
    console.log(`✅ Berhasil menghapus film ID ${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Gagal menghapus film ID ${id}:`, error.message);
    throw error;
  }
};
