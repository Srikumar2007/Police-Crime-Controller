import { useState, useEffect } from "react";
import api from "../../services/api";

const periodIcons = {
  Morning: "☀️",
  Afternoon: "🌤️",
  Evening: "🌅",
  Night: "🌙",
};

function ActivityTimeline() {
  const [timeline, setTimeline] = useState([]);

  useEffect(() => {
    api.get("/api/crime/timeline")
      .then((res) => setTimeline(res.data))
      .catch(() => setTimeline([]));
  }, []);

  const total = timeline.reduce((s, t) => s + t.count, 0);

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full" style={{ background: "#C9A84C" }} />
        Activity Timeline
      </h2>
      <div className="space-y-4">
        {timeline.length === 0 && (
          <p className="text-[#4A5C78] text-center py-4 text-sm">No timeline data</p>
        )}
        {timeline.map((item, index) => {
          const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-base">{periodIcons[item.period] || "📍"}</span>
                  <span className="text-white font-semibold text-sm">{item.period}</span>
                </div>
                <span className="text-[#8B9BB4] text-xs font-mono">{item.count} cases ({pct}%)</span>
              </div>
              <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: "rgba(139,155,180,0.08)" }}>
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${pct}%`,
                    background: item.period === "Night" ? "#6366F1" : item.period === "Evening" ? "#C9A84C" : item.period === "Afternoon" ? "#F59E0B" : "#22C55E",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ActivityTimeline;
