import axios from "axios";

export function getRequestErrorMessage(error, fallback = "Request failed. Please try again.") {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (typeof message === "string" && message.trim()) return message.trim();

    if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
      return "The request timed out. Please try again.";
    }

    if (!error.response) {
      return "Unable to reach the server. Check your connection and try again.";
    }

    if (error.response.status >= 500) {
      return "The server encountered a problem. Please try again shortly.";
    }

    if (error.response.status === 401) {
      return "Please log in again to continue.";
    }

    if (error.response.status === 403) {
      return "You don't have permission to complete this request.";
    }

    if (error.response.status === 404) {
      return "The requested resource could not be found.";
    }

    return fallback;
  }

  if (error instanceof Error && error.message) return error.message;
  return fallback;
}
