import { useState, useEffect } from "react";
import { FaUserSecret } from "react-icons/fa";
import MainLayout from "../layouts/MainLayout";
import CriminalCard from "../components/criminal/CriminalCard";
import CriminalHistory from "../components/criminal/CriminalHistory";
import { getOffenders, getOffenderById } from "../services/criminalService";

function CriminalProfile() {
  const [offenders, setOffenders] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getOffenders({ limit: 100 })
      .then((data) => {
        setOffenders(data);
        if (data.length > 0) loadDetail(data[0].offender_id);
      })
      .catch(() => setOffenders([]))
      .finally(() => setLoading(false));
  }, []);

  const loadDetail = async (id) => {
    setDetailLoading(true);
    try {
      const data = await getOffenderById(id);
      setSelected(data);
    } catch {
      setSelected(null);
    } finally {
      setDetailLoading(false);
    }
  };

  const filtered = offenders.filter(
    (o) =>
      o.name.toLowerCase().includes(search.toLowerCase()) ||
      (o.criminal_status || "").toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status) => {
    if (status === "Wanted") return "#EF4444";
    if (status === "Arrested") return "#22C55E";
    if (status === "Under Trial") return "#F59E0B";
    return "#8B9BB4";
  };

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <span className="w-1.5 h-8 rounded-full" style={{ background: "#C9A84C" }} />
          Criminal Profiles
        </h1>
        <p className="text-sm mt-1" style={{ color: "#8B9BB4" }}>
          {offenders.length} known offenders in the system
        </p>
      </div>
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Offender List Sidebar */}
        <div className="rounded-2xl p-4 max-h-[75vh] overflow-y-auto" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
          <input
            type="text"
            placeholder="Search criminals..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl px-4 py-2.5 text-sm mb-4"
            style={{ background: "#0E1628", border: "1px solid rgba(139,155,180,0.12)" }}
          />
          {loading && (
            <div className="py-8 text-center">
              <div className="w-6 h-6 border-4 border-t-transparent rounded-full animate-spin mx-auto" style={{ borderColor: "rgba(201,168,76,0.3)", borderTopColor: "transparent" }} />
            </div>
          )}
          {!loading && filtered.length === 0 && (
            <p className="text-[#4A5C78] text-center py-4 text-sm">No offenders found</p>
          )}
          {filtered.map((o) => (
            <button
              key={o.offender_id}
              onClick={() => loadDetail(o.offender_id)}
              className="w-full text-left p-3 rounded-xl mb-1.5 transition"
              style={{
                background: selected?.offender_id === o.offender_id ? "rgba(201,168,76,0.12)" : "transparent",
                border: selected?.offender_id === o.offender_id ? "1px solid rgba(201,168,76,0.2)" : "1px solid transparent",
                color: selected?.offender_id === o.offender_id ? "#C9A84C" : "#C8D4E6",
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0"
                  style={{ background: selected?.offender_id === o.offender_id ? "rgba(201,168,76,0.2)" : "rgba(139,155,180,0.08)", color: selected?.offender_id === o.offender_id ? "#C9A84C" : "#8B9BB4" }}
                >
                  {(o.name || "?")[0]}
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">{o.name}</p>
                  <p className="text-xs truncate" style={{ color: getStatusColor(o.criminal_status) }}>
                    {o.criminal_status}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="lg:col-span-3">
          {detailLoading && (
            <div className="rounded-2xl p-8 flex items-center justify-center h-80" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
              <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: "rgba(201,168,76,0.3)", borderTopColor: "transparent" }} />
            </div>
          )}
          {!detailLoading && selected && (
            <div className="grid lg:grid-cols-3 gap-6">
              <CriminalCard offender={selected} />
              <div className="lg:col-span-2">
                <CriminalHistory offender={selected} />
              </div>
            </div>
          )}
          {!detailLoading && !selected && (
            <div className="rounded-2xl p-8 flex items-center justify-center h-80" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
              <div className="text-center">
                <FaUserSecret className="mx-auto mb-3 text-3xl" style={{ color: "#4A5C78" }} />
                <p className="text-[#4A5C78] text-sm">Select an offender to view details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}

export default CriminalProfile;
