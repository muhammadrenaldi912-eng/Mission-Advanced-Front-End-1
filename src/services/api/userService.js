// User Service — API functions for user management (GET, PUT)

import apiClient from "./axiosInstance";


export const getUsers = async () => {
  try {
    const response = await apiClient.get("/users");
    return response.data;
  } catch (error) {
    console.error("❌ Gagal mengambil data users:", error.message);
    throw error;
  }
};


export const getUserById = async (id) => {
  try {
    const response = await apiClient.get(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.error(`❌ Gagal mengambil user ID ${id}:`, error.message);
    throw error;
  }
};


export const updateUserPremium = async (id, isPremium) => {
  try {
    const response = await apiClient.put(`/users/${id}`, { isPremium });
    console.log(`✅ Berhasil memperbarui status premium user ID ${id}:`, response.data);
    return response.data;
  } catch (error) {
    console.error(`❌ Gagal memperbarui status premium user ID ${id}:`, error.message);
    throw error;
  }
};


export const updateUserProfile = async (id, profileData) => {
  try {
    const response = await apiClient.put(`/users/${id}`, profileData);
    console.log(`✅ Profil user ID ${id} berhasil diperbarui:`, response.data);
    return response.data;
  } catch (error) {
    console.error(`❌ Gagal memperbarui profil user ID ${id}:`, error.message);
    throw error;
  }
};
