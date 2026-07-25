import api from "./api";

export async function getCrimes(params = {}) {
  const res = await api.get("/crimes", { params });
  return res.data;
}

export async function getCrimeById(id) {
  const res = await api.get(`/crime/${id}`);
  return res.data;
}

export async function getCrimeEvidence(id) {
  const res = await api.get(`/crime/${id}/evidence`);
  return res.data;
}

export async function createCrime(data) {
  const res = await api.post("/crime", data);
  return res.data;
}

export async function updateCrime(id, data) {
  const res = await api.put(`/crime/${id}`, data);
  return res.data;
}

export async function deleteCrime(id) {
  const res = await api.delete(`/crime/${id}`);
  return res.data;
}

export async function getFilteredCrimes(params = {}) {
  const res = await api.get("/api/crime/filter", { params });
  return res.data;
}

export async function getStatistics() {
  const res = await api.get("/api/crime/statistics");
  return res.data;
}

export async function getTrends() {
  const res = await api.get("/api/crime/trends");
  return res.data;
}

export async function getCategories() {
  const res = await api.get("/api/crime/categories");
  return res.data;
}

export async function getAreas() {
  const res = await api.get("/api/crime/areas");
  return res.data;
}

export async function getTimeline() {
  const res = await api.get("/api/crime/timeline");
  return res.data;
}

export async function getHotspots() {
  const res = await api.get("/api/crime/hotspots");
  return res.data;
}

export async function getRecentCrimes(limit = 6) {
  const res = await api.get(`/api/crime/recent?limit=${limit}`);
  return res.data;
}

export async function getRecentActivity(limit = 10) {
  const res = await api.get(`/api/crime/activity?limit=${limit}`);
  return res.data;
}

export async function getLocations(params = {}) {
  const res = await api.get("/api/locations", { params });
  return res.data;
}

export async function getHotspotDetails() {
  const res = await api.get("/api/crime/hotspot-details");
  return res.data;
}

export async function getPrediction() {
  const res = await api.get("/api/crime/prediction");
  return res.data;
}
