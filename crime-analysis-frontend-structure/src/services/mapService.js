import api from "./api";

export async function getHotspots() {
  const res = await api.get("/api/crime/hotspots");
  return res.data;
}

export async function getPoliceStations() {
  const res = await api.get("/api/police-stations");
  return res.data;
}
