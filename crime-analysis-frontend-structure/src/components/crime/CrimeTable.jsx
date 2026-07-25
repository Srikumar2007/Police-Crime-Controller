import { getStatusBadge } from "../../utils/helpers";

function CrimeTable({ crimes, loading, onSelectCrime, page, totalPages, onPrev, onNext }) {
  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <table className="w-full">
        <thead>
          <tr className="table-header">
            <th className="p-4 text-left text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Case ID</th>
            <th className="p-4 text-left text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Crime Type</th>
            <th className="p-4 text-left text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Location</th>
            <th className="p-4 text-left text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Victim</th>
            <th className="p-4 text-left text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Offender</th>
            <th className="p-4 text-left text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Date</th>
            <th className="p-4 text-left text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {loading && (
            <tr>
              <td colSpan={7} className="p-12 text-center">
                <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto" style={{ borderColor: "rgba(201,168,76,0.3)", borderTopColor: "transparent" }} />
              </td>
            </tr>
          )}
          {!loading && crimes.length === 0 && (
            <tr>
              <td colSpan={7} className="p-12 text-center text-[#4A5C78] text-sm">No crimes found</td>
            </tr>
          )}
          {!loading &&
            crimes.map((crime) => (
              <tr
                key={crime.crime_id}
                onClick={() => onSelectCrime?.(crime.crime_id)}
                className="table-row cursor-pointer"
              >
                <td className="p-4 font-mono text-sm" style={{ color: "#C9A84C" }}>#{crime.crime_id}</td>
                <td className="p-4 text-white text-sm font-medium">{crime.crime_type}</td>
                <td className="p-4 text-sm" style={{ color: "#C8D4E6" }}>
                  {crime.location?.city || crime.location?.district || "—"}
                </td>
                <td className="p-4 text-sm" style={{ color: "#C8D4E6" }}>{crime.victim?.name || "—"}</td>
                <td className="p-4 text-sm" style={{ color: "#C8D4E6" }}>{crime.offender?.name || "—"}</td>
                <td className="p-4 text-xs" style={{ color: "#8B9BB4" }}>{crime.crime_date}</td>
                <td className={`p-4 font-semibold text-xs ${getStatusBadge(crime.status)}`}>
                  {crime.status}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      {totalPages > 1 && (
        <div className="flex justify-between items-center px-6 py-4" style={{ borderTop: "1px solid rgba(201,168,76,0.06)" }}>
          <span className="text-xs" style={{ color: "#8B9BB4" }}>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={onPrev}
              disabled={page <= 1}
              className="px-4 py-2 rounded-xl text-sm font-medium transition disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ background: "rgba(14,22,40,0.8)", border: "1px solid rgba(139,155,180,0.1)", color: "#C8D4E6" }}
            >
              Prev
            </button>
            <button
              onClick={onNext}
              disabled={page >= totalPages}
              className="px-4 py-2 rounded-xl text-sm font-medium transition disabled:opacity-30 disabled:cursor-not-allowed"
              style={{ background: "rgba(14,22,40,0.8)", border: "1px solid rgba(139,155,180,0.1)", color: "#C8D4E6" }}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CrimeTable;
