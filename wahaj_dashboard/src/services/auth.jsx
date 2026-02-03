import React, { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

const getStoredRole = () => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("wahaj_role");
};

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState(getStoredRole());

  const login = (nextRole) => {
    localStorage.setItem("wahaj_role", nextRole);
    setRole(nextRole);
  };

  const logout = () => {
    localStorage.removeItem("wahaj_role");
    setRole(null);
  };

  const value = useMemo(() => ({ role, login, logout }), [role]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};
