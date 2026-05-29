import React, { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

/* ── Slugify company name → URL-safe string ─────────────────
   "Tata Consultancy Services (TCS)" → "tata-consultancy-services-tcs"
────────────────────────────────────────────────────────────── */
export function slugify(name = "") {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/* ── Context ─────────────────────────────────────────────── */
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (u) => {
    const companySlug = u.companySlug || slugify(u.companyName || "");
    setUser({ ...u, companySlug });
  };

  const logout = () => setUser(null);

  const updateUser = (patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

/* ── useAuth ─────────────────────────────────────────────── */
export function useAuth() {
  return useContext(AuthContext);
}

/* ── useCompanyNav ───────────────────────────────────────────
   Drop-in replacement for useNavigate() that keeps paths as-is.

   Usage (in any page):
     const nav = useCompanyNav();
     nav("/manager/all-calls");   →  navigates to /manager/all-calls
────────────────────────────────────────────────────────────── */
export function useCompanyNav() {
  const navigate = useNavigate();

  return (path, options) => {
    navigate(path, options);
  };
}

/* ── useCompanyPath ──────────────────────────────────────────
   Returns a path string unchanged.
   Useful for backPath props, hrefs, Link to= etc.

   Usage:
     const cp = useCompanyPath();
     <PageShell backPath={cp("/manager/home")} />
────────────────────────────────────────────────────────────── */
export function useCompanyPath() {
  return (path) => path;
}
