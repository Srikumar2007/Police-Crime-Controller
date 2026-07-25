import { useState } from "react";
import { CRIME_TYPES } from "../../utils/constants";

function CrimeFilter({ onFilter, onReset, filters }) {
  const [type, setType] = useState(filters.type || "");
  const [area, setArea] = useState(filters.area || "");

  const handleSearch = () => {
    const params = {};
    if (type) params.type = type;
    if (area) params.area = area;
    onFilter(params);
  };

  const handleReset = () => {
    setType("");
    setArea("");
    onReset();
  };

  const inputStyle = "w-full rounded-xl px-4 py-3 text-white text-sm focus:outline-none transition";

  return (
    <div className="rounded-2xl p-5 flex flex-col md:flex-row gap-4 items-end" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <div className="flex-1">
        <label className="block text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: "#8B9BB4" }}>Crime Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className={inputStyle}
          style={{ background: "#0E1628", border: "1px solid rgba(139,155,180,0.12)" }}
        >
          <option value="">All Crime Types</option>
          {CRIME_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="flex-1">
        <label className="block text-xs font-semibold tracking-wider uppercase mb-2" style={{ color: "#8B9BB4" }}>Area / District</label>
        <input
          type="text"
          placeholder="e.g. Bangalore Urban"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className={inputStyle}
          style={{ background: "#0E1628", border: "1px solid rgba(139,155,180,0.12)" }}
        />
      </div>
      <div className="flex gap-3">
        <button
          onClick={handleSearch}
          className="btn text-sm px-6 py-3"
        >
          Search
        </button>
        <button
          onClick={handleReset}
          className="btn-secondary text-sm px-6 py-3 rounded-xl"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default CrimeFilter;
