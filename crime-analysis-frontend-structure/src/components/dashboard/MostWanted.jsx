import { useState, useEffect } from "react";
import { getOffenders } from "../../services/criminalService";

function MostWanted() {
  const [criminals, setCriminals] = useState([]);

  useEffect(() => {
    getOffenders({ limit: 5 })
      .then((data) => setCriminals(data))
      .catch(() => setCriminals([]));
  }, []);

  const getStatusColor = (status) => {
    if (status === "Wanted") return "#EF4444";
    if (status === "Arrested") return "#22C55E";
    if (status === "Under Trial") return "#F59E0B";
    return "#8B9BB4";
  };

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full" style={{ background: "#EF4444" }} />
        Known Offenders
      </h2>
      <div className="space-y-3">
        {criminals.length === 0 && (
          <p className="text-[#4A5C78] text-center py-4 text-sm">No data</p>
        )}
        {criminals.slice(0, 5).map((c) => (
          <div
            key={c.offender_id}
            className="flex items-center justify-between rounded-xl p-3"
            style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)" }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{ background: "rgba(201,168,76,0.15)", color: "#C9A84C" }}>
                {(c.name || "?")[0]}
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">{c.name}</h3>
                <p className="text-xs" style={{ color: getStatusColor(c.criminal_status) }}>
                  {c.criminal_status || "Unknown"}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MostWanted;
