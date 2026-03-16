import React, { createContext, useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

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

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/* ── useAuth ─────────────────────────────────────────────── */
export function useAuth() {
  return useContext(AuthContext);
}

/* ── useCompanyNav ───────────────────────────────────────────
   Drop-in replacement for useNavigate() that automatically
   prefixes every path with /:company.

   Usage (in any page):
     const nav = useCompanyNav();
     nav("/manager/all-calls");   →  navigates to /tcs/manager/all-calls
────────────────────────────────────────────────────────────── */
export function useCompanyNav() {
  const navigate = useNavigate();
  const { company } = useParams();

  return (path, options) => {
    navigate(`/${company}${path}`, options);
  };
}

/* ── useCompanyPath ──────────────────────────────────────────
   Returns a path string prefixed with /:company.
   Useful for backPath props, hrefs, Link to= etc.

   Usage:
     const cp = useCompanyPath();
     <PageShell backPath={cp("/manager/home")} />
────────────────────────────────────────────────────────────── */
export function useCompanyPath() {
  const { company } = useParams();
  return (path) => `/${company}${path}`;
}