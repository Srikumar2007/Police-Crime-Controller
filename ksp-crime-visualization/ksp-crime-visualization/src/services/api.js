import axios from "axios";

/**
 * Central Axios client for the KSP Crime Database backend.
 *
 * Every function here is a thin wrapper around a real FastAPI endpoint.
 * Nothing in this file invents or caches fake crime data — if the request
 * fails, the caller receives a rejected promise and is responsible for
 * showing a loading/error state (see hooks/useCrimeData.js).
 */

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach the officer's auth token (set by the login flow) to every request.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("ksp_auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize errors so hooks/components can render a consistent message.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.detail ||
      error.message ||
      "Unable to reach the KSP crime database.";
    return Promise.reject(new Error(message));
  }
);

/** GET /api/crime/statistics — KPI cards (total, solved, pending, high-risk areas) */
export const getStatistics = (params = {}) =>
  apiClient.get("/crime/statistics", { params }).then((res) => res.data);

/** GET /api/crime/trends — monthly crime counts for the trend line chart */
export const getCrimeTrends = (params = {}) =>
  apiClient.get("/crime/trends", { params }).then((res) => res.data);

/** GET /api/crime/categories — crime-type distribution for the pie chart */
export const getCrimeCategories = (params = {}) =>
  apiClient.get("/crime/categories", { params }).then((res) => res.data);

/** GET /api/crime/areas — area/district totals for the bar chart */
export const getCrimeAreas = (params = {}) =>
  apiClient.get("/crime/areas", { params }).then((res) => res.data);

/** GET /api/crime/timeline — crimes bucketed by time of day */
export const getCrimeTimeline = (params = {}) =>
  apiClient.get("/crime/timeline", { params }).then((res) => res.data);

/** GET /api/crime/hotspots — {latitude, longitude, intensity} points for the heatmap */
export const getCrimeHotspots = (params = {}) =>
  apiClient.get("/crime/hotspots", { params }).then((res) => res.data);

/**
 * GET /api/crime/filter — shared filter endpoint used by the Filters panel.
 * filters may include: type, area, policeStation, dateFrom, dateTo
 */
export const getFilteredCrimes = (filters = {}) =>
  apiClient.get("/crime/filter", { params: filters }).then((res) => res.data);

/** GET /api/police-stations — used to populate the "Police Station" filter dropdown */
export const getPoliceStations = () =>
  apiClient.get("/police-stations").then((res) => res.data);

/** POST /api/auth/login — { username, password } → { token, officer } */
export const login = (credentials) =>
  apiClient.post("/auth/login", credentials).then((res) => res.data);

export default apiClient;
