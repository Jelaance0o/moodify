import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000",
  withCredentials:true
});
// http://localhost:3000/api/auth/login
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

