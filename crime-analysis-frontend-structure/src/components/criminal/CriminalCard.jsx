import CriminalPhoto from "./CriminalPhoto";

function CriminalCard({ offender, loading }) {
  if (loading) {
    return (
      <div className="rounded-2xl p-6 flex items-center justify-center h-80" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
        <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: "rgba(201,168,76,0.3)", borderTopColor: "transparent" }} />
      </div>
    );
  }

  if (!offender) {
    return (
      <div className="rounded-2xl p-6 flex items-center justify-center h-80" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
        <p className="text-[#4A5C78] text-sm">No offender data</p>
      </div>
    );
  }

  const getStatusStyle = (status) => {
    if (status === "Wanted") return { bg: "rgba(239,68,68,0.12)", color: "#EF4444" };
    if (status === "Arrested") return { bg: "rgba(34,197,94,0.12)", color: "#22C55E" };
    if (status === "Under Trial") return { bg: "rgba(245,158,11,0.12)", color: "#F59E0B" };
    return { bg: "rgba(139,155,180,0.08)", color: "#8B9BB4" };
  };

  const st = getStatusStyle(offender.criminal_status);

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <CriminalPhoto name={offender.name} />
      <h2 className="text-xl font-bold text-white mt-6">{offender.name}</h2>
      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mt-2" style={{ background: st.bg, color: st.color }}>
        {offender.criminal_status || "Unknown"}
      </span>
      <div className="mt-6 space-y-3">
        <div className="flex justify-between py-2" style={{ borderBottom: "1px solid rgba(139,155,180,0.06)" }}>
          <span className="text-sm" style={{ color: "#8B9BB4" }}>Age</span>
          <span className="text-white text-sm font-medium">{offender.age || "—"}</span>
        </div>
        <div className="flex justify-between py-2" style={{ borderBottom: "1px solid rgba(139,155,180,0.06)" }}>
          <span className="text-sm" style={{ color: "#8B9BB4" }}>Gender</span>
          <span className="text-white text-sm font-medium">{offender.gender || "—"}</span>
        </div>
        <div className="flex justify-between py-2" style={{ borderBottom: "1px solid rgba(139,155,180,0.06)" }}>
          <span className="text-sm" style={{ color: "#8B9BB4" }}>Status</span>
          <span className="text-sm font-bold" style={{ color: st.color }}>{offender.criminal_status || "—"}</span>
        </div>
      </div>
    </div>
  );
}

export default CriminalCard;
