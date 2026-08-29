import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../Services/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const token = localStorage.getItem("shopsphere_token");
    if (!token) {
      setLoading(false);
      return;
    }
    authApi
      .me()
      .then(setUser)
      .catch(() => {
        localStorage.removeItem("shopsphere_token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);
  const login = async (email, password) => {
    await authApi.login(email, password);
    const profile = await authApi.me();
    setUser(profile);
    return profile;
  };
  const register = async (payload) => {
    const created = await authApi.register(payload);
    await login(payload.email, payload.password);
    return created;
  };
  const logout = () => {
    localStorage.removeItem("shopsphere_token");
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{ user, loading, isLoggedIn: !!user, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export function useAuth() {
  return useContext(AuthContext);
}
