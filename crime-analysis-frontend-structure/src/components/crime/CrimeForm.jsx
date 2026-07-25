import { useState, useEffect } from "react";
import { FaTimes } from "react-icons/fa";
import { createCrime, getLocations } from "../../services/crimeService";
import { getOffenders } from "../../services/criminalService";
import api from "../../services/api";

const CRIME_TYPES = [
  "Theft", "Robbery", "Fraud", "Cyber Crime", "Assault",
  "Burglary", "Murder", "Kidnapping", "Drug Offense", "Other",
];

const STATUSES = ["Open", "Investigating", "Solved"];

function CrimeForm({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    crime_type: "",
    crime_date: "",
    crime_time: "",
    status: "Open",
    victim_id: "",
    offender_id: "",
    police_station_id: "",
    location_id: "",
  });
  const [victims, setVictims] = useState([]);
  const [offenders, setOffenders] = useState([]);
  const [stations, setStations] = useState([]);
  const [locations, setLocations] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api.get("/victims?limit=100").then((r) => r.data).catch(() => []),
      getOffenders({ limit: 100 }).catch(() => []),
      api.get("/api/police-stations").then((r) => r.data).catch(() => []),
      getLocations({ limit: 200 }).catch(() => []),
    ])
      .then(([v, o, s, l]) => {
        setVictims(Array.isArray(v) ? v : []);
        setOffenders(Array.isArray(o) ? o : []);
        setStations(Array.isArray(s) ? s : []);
        setLocations(Array.isArray(l) ? l : []);
      });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    if (!form.crime_type || !form.crime_date || !form.crime_time || !form.victim_id || !form.offender_id || !form.police_station_id || !form.location_id) {
      setError("All fields are required");
      setSubmitting(false);
      return;
    }

    try {
      const payload = {
        crime_type: form.crime_type,
        crime_date: form.crime_date,
        crime_time: form.crime_time + ":00",
        status: form.status,
        victim_id: parseInt(form.victim_id),
        offender_id: parseInt(form.offender_id),
        police_station_id: parseInt(form.police_station_id),
        location_id: parseInt(form.location_id),
      };
      await createCrime(payload);
      onSuccess?.();
      onClose?.();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to create crime");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition";
  const labelClass = "block text-slate-400 text-sm mb-2";

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Register New Crime</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <FaTimes size={24} />
          </button>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-400 px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Crime Type *</label>
              <select name="crime_type" value={form.crime_type} onChange={handleChange} className={inputClass}>
                <option value="">Select Crime Type</option>
                {CRIME_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Status *</label>
              <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Date *</label>
              <input type="date" name="crime_date" value={form.crime_date} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Time *</label>
              <input type="time" name="crime_time" value={form.crime_time} onChange={handleChange} className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Victim *</label>
            <select name="victim_id" value={form.victim_id} onChange={handleChange} className={inputClass}>
              <option value="">Select Victim</option>
              {victims.map((v) => (
                <option key={v.victim_id} value={v.victim_id}>{v.name} (Age: {v.age})</option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Offender *</label>
            <select name="offender_id" value={form.offender_id} onChange={handleChange} className={inputClass}>
              <option value="">Select Offender</option>
              {offenders.map((o) => (
                <option key={o.offender_id} value={o.offender_id}>{o.name} — {o.criminal_status}</option>
              ))}
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className={labelClass}>Police Station *</label>
              <select name="police_station_id" value={form.police_station_id} onChange={handleChange} className={inputClass}>
                <option value="">Select Police Station</option>
                {stations.map((s) => (
                  <option key={s.station_id || s.id} value={s.station_id || s.id}>{s.station_name || s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Location *</label>
              <select name="location_id" value={form.location_id} onChange={handleChange} className={inputClass}>
                <option value="">Select Location</option>
                {locations.map((l) => (
                  <option key={l.location_id} value={l.location_id}>{l.address}, {l.city}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50"
            >
              {submitting ? "Registering..." : "Register Crime"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-slate-700 hover:bg-slate-600 text-slate-300 font-semibold py-3 px-6 rounded-xl transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CrimeForm;
