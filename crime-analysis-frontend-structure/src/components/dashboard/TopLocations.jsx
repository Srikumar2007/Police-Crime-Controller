import { useNavigate } from "react-router-dom";

function TopLocations({ areas }) {
  const navigate = useNavigate();
  const locations = (areas || []).slice(0, 6);
  const maxCount = Math.max(...locations.map((l) => l.count), 1);

  const getRisk = (count) => {
    const pct = (count / maxCount) * 100;
    if (pct >= 75) return { label: "Critical", color: "#EF4444", bar: "#EF4444" };
    if (pct >= 50) return { label: "High", color: "#F97316", bar: "#F97316" };
    if (pct >= 25) return { label: "Medium", color: "#F59E0B", bar: "#F59E0B" };
    return { label: "Low", color: "#3B82F6", bar: "#3B82F6" };
  };

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="w-1 h-5 rounded-full" style={{ background: "#C9A84C" }} />
          Crime Hotspots
        </h2>
        <button
          onClick={() => navigate("/crime-maps")}
          className="text-xs font-semibold transition px-3 py-1.5 rounded-lg"
          style={{ color: "#C9A84C", background: "rgba(201,168,76,0.08)" }}
        >
          View Map →
        </button>
      </div>
      <div className="space-y-3">
        {locations.length === 0 && (
          <p className="text-[#4A5C78] text-center py-4 text-sm">No data available</p>
        )}
        {locations.map((item, index) => {
          const risk = getRisk(item.count);
          const pct = Math.round((item.count / maxCount) * 100);
          return (
            <div key={index} className="rounded-xl p-3" style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)" }}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-white font-medium text-sm">{item.area}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold" style={{ color: risk.color }}>{risk.label}</span>
                  <span className="text-[#8B9BB4] text-xs font-mono">{item.count}</span>
                </div>
              </div>
              <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(139,155,180,0.08)" }}>
                <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: risk.bar }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TopLocations;
