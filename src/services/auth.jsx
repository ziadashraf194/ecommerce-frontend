import Cookies from "js-cookie";
import { API_BASE } from "../config";
const parseJwt = (token) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
};

export const loginUser = async (email, password) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "failed to login");
  return data;
};

export const registerUser = async (firstName, lastName, email, password) => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ firstName, lastName, email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "failed to register");
  return data;
};

export const getToken = () => {
  const token = Cookies.get("token");
  if (!token) return null;
  return token.startsWith("Bearer ") ? token.slice(7) : token;
};
export const getUser = () => {
  const token = Cookies.get("token");
  if (!token) return null;
  const cleanToken = token.startsWith("Bearer ") ? token.slice(7) : token;
  const payload = parseJwt(cleanToken);
  if (!payload) return null;
  return {
    slug: payload.slug,
    role: payload.role,
  };
};

export const setSession = (token, user) => {
  Cookies.set("token", token, { expires: 7, path: "/" });
  localStorage.setItem("user", JSON.stringify(user));
};

export const logout = () => {
  Cookies.remove("token");
};