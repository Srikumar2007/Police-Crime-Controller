/**
 * Pure formatting helpers shared by the charts and dashboard.
 * These only reshape/format data returned by the backend — they never
 * invent numbers.
 */

/** 50000 -> "50,000" */
export const formatNumber = (value) => {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  return Number(value).toLocaleString("en-IN");
};

/** 0.643 -> "64.3%" (also accepts already-percent values like 64.3) */
export const formatPercent = (value, { alreadyPercent = false } = {}) => {
  if (value === null || value === undefined || Number.isNaN(value)) return "—";
  const pct = alreadyPercent ? value : value * 100;
  return `${pct.toFixed(1)}%`;
};

/** Derives a solved-rate percentage from statistics API response fields. */
export const getSolveRate = (stats) => {
  if (!stats || !stats.totalCrimes) return null;
  return (stats.solvedCases / stats.totalCrimes) * 100;
};

/** Sorts [{name/area, value/count}] descending, useful before charting. */
export const sortByValueDesc = (items, key) =>
  Array.isArray(items) ? [...items].sort((a, b) => (b[key] ?? 0) - (a[key] ?? 0)) : [];

/** Maps a 0-100 intensity value to a heatmap color stop. */
export const intensityToColor = (intensity) => {
  if (intensity >= 75) return "#C1443C"; // alert.500
  if (intensity >= 45) return "#E4C567"; // brass.400
  return "#3FA79A"; // signal.teal
};

/** Buckets an hour (0-23) into Morning / Afternoon / Evening / Night. */
export const hourToBucket = (hour) => {
  if (hour >= 5 && hour < 12) return "Morning";
  if (hour >= 12 && hour < 17) return "Afternoon";
  if (hour >= 17 && hour < 21) return "Evening";
  return "Night";
};

/** Formats an ISO date string as "12 Jul 2026" for table/tooltip display. */
export const formatDate = (isoString) => {
  if (!isoString) return "—";
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return isoString;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
};
