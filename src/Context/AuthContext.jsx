import { createContext, useContext, useState } from "react";

// Ek hi context object, chahe file do baar load ho jaye
// (Windows par import path ke case me farak hone se aisa ho sakta hai)
const AuthContext =
  globalThis.__jobboardAuthContext ??
  (globalThis.__jobboardAuthContext = createContext(null));

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  // Login / register ke baad backend ka response yahan do
  const login = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);