export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const CRIME_TYPES = [
  "Theft", "Robbery", "Fraud", "Cyber Crime", "Assault",
  "Burglary", "Murder", "Kidnapping", "Drug Offense", "Other",
];

export const STATUSES = ["Open", "Investigating", "Solved"];
