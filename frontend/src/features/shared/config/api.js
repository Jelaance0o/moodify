const localApiUrl = "http://localhost:3000";
const productionApiUrl = "https://moodify-392l.onrender.com";

export const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.PROD ? productionApiUrl : localApiUrl);
