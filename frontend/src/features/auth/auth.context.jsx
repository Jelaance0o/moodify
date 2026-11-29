import { createContext, useEffect, useState } from "react";
import { getMe } from "./services/auth.api";
import { getRequestErrorMessage } from "../shared/utils/requestError";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");

  useEffect(() => {
    getMe()
      .then((data) => {
        setUser(data.user);
        setSessionError("");
      })
      .catch((error) => {
        setUser(null);
        if (error.response?.status !== 401) {
          setSessionError(getRequestErrorMessage(error, "Unable to check your session."));
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading, sessionError }}>
      {children}
    </AuthContext.Provider>
  );
};
