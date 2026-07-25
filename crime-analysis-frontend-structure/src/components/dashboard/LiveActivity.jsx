import { useState, useEffect } from "react";
import api from "../../services/api";

function LiveActivity() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    api.get("/api/crime/activity?limit=8")
      .then((res) => setLogs(res.data))
      .catch(() => setLogs(["System initialized", "Dashboard loaded"]));
  }, []);

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full" style={{ background: "#C9A84C" }} />
        Live Activity
      </h2>
      <div className="space-y-3">
        {logs.length === 0 && (
          <p className="text-[#4A5C78] text-center py-4 text-sm">No activity</p>
        )}
        {logs.map((log, index) => (
          <div
            key={index}
            className="p-3 rounded-xl text-sm flex items-center gap-3"
            style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)", color: "#C8D4E6" }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="line-clamp-1">{log}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LiveActivity;
