import { getStatusBadge } from "../../utils/helpers";

function CriminalHistory({ offender }) {
  const crimes = offender?.crimes || [];

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full" style={{ background: "#C9A84C" }} />
        Crime History
      </h2>
      {crimes.length === 0 && (
        <p className="text-[#4A5C78] text-center py-8 text-sm">No crime history available</p>
      )}
      <div className="space-y-3">
        {crimes.map((crime, i) => (
          <div
            key={crime.crime_id || i}
            className="rounded-xl p-4 transition"
            style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)", borderLeft: "3px solid #C9A84C" }}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-white font-semibold text-sm">
                  {crime.crime_type}
                </h3>
                <p className="text-xs mt-1" style={{ color: "#8B9BB4" }}>
                  {crime.location?.city || crime.location?.district || "Unknown location"}
                  {crime.victim?.name ? ` — Victim: ${crime.victim.name}` : ""}
                </p>
              </div>
              <div className="text-right shrink-0 ml-4">
                <span className={`px-3 py-1 rounded-full text-xs ${getStatusBadge(crime.status)}`}>
                  {crime.status}
                </span>
                <p className="text-xs mt-1.5 font-mono" style={{ color: "#4A5C78" }}>{crime.crime_date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CriminalHistory;
