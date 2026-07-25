import api from "./api";

export async function login(username, password) {
  const res = await api.post("/auth/login", { username, password });
  const data = res.data;
  localStorage.setItem("token", data.token);
  localStorage.setItem("officer", JSON.stringify(data.officer || {}));
  return data;
}

export async function register(username, password, role = "officer", name = "") {
  const res = await api.post("/auth/register", {
    username,
    password,
    role,
    name,
  });
  return res.data;
}

export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("officer");
}

export function getToken() {
  return localStorage.getItem("token");
}

export function getOfficer() {
  try {
    return JSON.parse(localStorage.getItem("officer"));
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return !!getToken();
}
