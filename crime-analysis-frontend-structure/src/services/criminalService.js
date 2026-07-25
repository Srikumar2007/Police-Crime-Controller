import api from "./api";

export async function getOffenders(params = {}) {
  const res = await api.get("/offenders", { params });
  return res.data;
}

export async function getOffenderById(id) {
  const res = await api.get(`/offender/${id}`);
  return res.data;
}

export async function getOffenderWithCrimes(id) {
  const res = await api.get(`/offender/${id}?include_crimes=true`);
  return res.data;
}
