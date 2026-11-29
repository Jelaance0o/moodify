import axios from "axios"
import { apiBaseUrl } from "../../shared/config/api";

const api = axios.create({
  baseURL: apiBaseUrl,
  withCredentials:true
});
export async function login({ username, email, password }) {

    const response = await api.post("/api/auth/login", {
      email,
      username,
      password,
    });
    return response.data;
}
export async function register({ email, username, password }) {
  const response = await api.post("/api/auth/register", {
    email,
    username,
    password,
  });

  return response.data;
}



export async function getMe(){
   const response = await api.get("/api/auth/get-me")

   return response.data
}

export async function logout(){
   const response = await api.get("/api/auth/logout");

   return response.data
}

