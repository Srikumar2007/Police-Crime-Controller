import { useState, useEffect } from "react";
import api from "../../services/api";
import { getStatusBadge } from "../../utils/helpers";

function RecentCrimes() {
  const [crimes, setCrimes] = useState([]);

  useEffect(() => {
    api.get("/api/crime/recent?limit=6")
      .then((res) => setCrimes(res.data))
      .catch(() => setCrimes([]));
  }, []);

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full" style={{ background: "#C9A84C" }} />
        Recent Crime Activity
      </h2>
      <div className="space-y-3">
        {crimes.length === 0 && (
          <p className="text-[#4A5C78] text-center py-8 text-sm">No recent crimes</p>
        )}
        {crimes.map((crime) => (
          <div
            key={crime.crime_id}
            className="flex justify-between items-center rounded-xl p-4 transition"
            style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)" }}
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full" style={{ background: crime.status === "Solved" ? "#22C55E" : crime.status === "Open" ? "#EF4444" : "#F59E0B" }} />
              <div>
                <h3 className="text-white font-semibold text-sm">
                  {crime.crime_type || "Unknown"}
                </h3>
                <p className="text-[#8B9BB4] text-xs">
                  {crime.location?.city || crime.location?.district || "Unknown"}
                </p>
              </div>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(crime.status)}`}>
              {crime.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentCrimes;
