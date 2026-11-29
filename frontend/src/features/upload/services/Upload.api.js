import axios from "axios";
import { apiBaseUrl } from "../../shared/config/api";

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials: true,
});

export async function uploadSong(formData) {
  const response = await api.post("/api/songs", formData);
  return response.data;
}