export function formatNumber(num) {
  if (!num && num !== 0) return "0";
  return num.toLocaleString("en-IN");
}

export function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getStatusBadge(status) {
  if (status === "Solved") return "bg-emerald-500/20 text-emerald-400";
  if (status === "Open") return "bg-red-500/20 text-red-400";
  if (status === "Investigating") return "bg-amber-500/20 text-amber-400";
  return "bg-slate-500/20 text-slate-400";
}

export function getStatusDot(status) {
  if (status === "Solved") return "bg-emerald-500";
  if (status === "Open") return "bg-red-500";
  if (status === "Investigating") return "bg-amber-500";
  return "bg-slate-500";
}

export function getInitials(name) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
