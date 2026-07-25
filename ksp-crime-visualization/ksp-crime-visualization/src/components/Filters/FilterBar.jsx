import { useEffect, useState } from "react";
import { getPoliceStations } from "../../services/api";

const CRIME_TYPES = [
  "All Types",
  "Robbery",
  "Cyber Crime",
  "Assault",
  "Burglary",
  "Homicide",
  "Fraud",
];

/**
 * FilterBar
 * Collects officer-selected filters and reports them upward via
 * onChange({ type, area, policeStation, dateFrom, dateTo }). The parent
 * (Dashboard.jsx) is responsible for forwarding these as query params to
 * every chart/map hook — see GET /api/crime/filter.
 */
export default function FilterBar({ onChange }) {
  const [type, setType] = useState("All Types");
  const [area, setArea] = useState("");
  const [policeStation, setPoliceStation] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [stations, setStations] = useState([]);
  const [stationsError, setStationsError] = useState(false);

  useEffect(() => {
    getPoliceStations()
      .then((list) => setStations(Array.isArray(list) ? list : []))
      .catch(() => setStationsError(true));
  }, []);

  const apply = () => {
    onChange?.({
      type: type === "All Types" ? undefined : type,
      area: area || undefined,
      policeStation: policeStation || undefined,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
    });
  };

  const reset = () => {
    setType("All Types");
    setArea("");
    setPoliceStation("");
    setDateFrom("");
    setDateTo("");
    onChange?.({});
  };

  const inputClass =
    "bg-ink-800 border border-brass-500/15 rounded-sm px-3 py-2 text-sm text-paper-100 focus:border-brass-500/50 outline-none w-full";

  return (
    <div className="case-panel p-4 pt-6 mb-6">
      <span className="case-tab">Filters</span>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div>
          <label className="block text-[10px] uppercase tracking-wide text-mute-400 mb-1">
            Crime Type
          </label>
          <select className={inputClass} value={type} onChange={(e) => setType(e.target.value)}>
            {CRIME_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-wide text-mute-400 mb-1">
            District / Area
          </label>
          <input
            className={inputClass}
            placeholder="e.g. Bangalore East"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-wide text-mute-400 mb-1">
            Police Station
          </label>
          <select
            className={inputClass}
            value={policeStation}
            onChange={(e) => setPoliceStation(e.target.value)}
            disabled={stationsError}
          >
            <option value="">
              {stationsError ? "Unavailable" : "All Stations"}
            </option>
            {stations.map((s) => (
              <option key={s.id || s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-wide text-mute-400 mb-1">
            From
          </label>
          <input
            type="date"
            className={inputClass}
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-wide text-mute-400 mb-1">
            To
          </label>
          <input
            type="date"
            className={inputClass}
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={apply}
          className="text-xs font-display tracking-[0.15em] uppercase bg-brass-500/15 text-brass-400 border border-brass-500/30 px-4 py-2 rounded-sm hover:bg-brass-500/25 transition-colors"
        >
          Apply Filters
        </button>
        <button
          onClick={reset}
          className="text-xs font-display tracking-[0.15em] uppercase text-mute-400 border border-mute-500/20 px-4 py-2 rounded-sm hover:text-paper-100 hover:border-mute-500/40 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
