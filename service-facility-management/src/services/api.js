import axios from 'axios';

// Ganti URL ini dengan alamat server backend temanmu nanti
const API = axios.create({
  baseURL: 'http://localhost:8000/api',
});

// Otomatis kirim token login jika backend memakai JWT/Bearer Token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('campus_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const loginUser = (credentials) => API.post('/login', credentials);
export const registerUser = (data) => API.post('/register', data);

// Laporan Pengaduan (pakai FormData karena mengandung file foto)
export const fetchReports = () => API.get('/laporan');
export const createReport = (formData) =>
  API.post('/laporan', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const updateReportStatus = (id, status) =>
  API.patch(`/laporan/${id}/status`, { status });
export const deleteReport = (id) => API.delete(`/laporan/${id}`);

// Komentar & Rating
export const postComment = (reportId, isi) =>
  API.post(`/laporan/${reportId}/komentar`, { isi });
export const postRating = (reportId, rating) =>
  API.post(`/laporan/${reportId}/rating`, { rating });

// Master Data Fasilitas (Admin)
export const fetchFacilities = () => API.get('/fasilitas');
export const createFacility = (data) => API.post('/fasilitas', data);
export const updateFacility = (id, data) => API.put(`/fasilitas/${id}`, data);
export const deleteFacility = (id) => API.delete(`/fasilitas/${id}`);

export default API;