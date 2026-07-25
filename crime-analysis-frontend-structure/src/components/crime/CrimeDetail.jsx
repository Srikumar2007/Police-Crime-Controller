import { useState, useEffect } from "react";
import { FaTimes, FaMapMarkerAlt, FaUser, FaUserSecret, FaBuilding, FaCalendarAlt, FaClock, FaGavel } from "react-icons/fa";
import api from "../../services/api";
import { getStatusBadge } from "../../utils/helpers";

function CrimeDetail({ crimeId, onClose }) {
  const [crime, setCrime] = useState(null);
  const [evidence, setEvidence] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!crimeId) return;
    setLoading(true);
    Promise.all([
      api.get(`/crime/${crimeId}`),
      api.get(`/api/crime/${crimeId}/evidence`).catch(() => ({ data: [] })),
    ])
      .then(([crimeRes, evRes]) => {
        setCrime(crimeRes.data);
        setEvidence(evRes.data || []);
      })
      .catch(() => setCrime(null))
      .finally(() => setLoading(false));
  }, [crimeId]);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-3xl p-12">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  if (!crime) return null;

  const Row = ({ icon: Icon, label, value, color = "text-slate-400" }) => (
    <div className="flex items-center gap-4 py-3 border-b border-slate-800/60">
      <Icon className={`${color} w-5 text-center`} />
      <span className="text-slate-400 w-32 text-sm">{label}</span>
      <span className="text-white font-medium text-right flex-1">{value || "—"}</span>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-slate-900 border border-slate-700 rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center">
              <FaGavel className="text-blue-400 text-xl" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Case #{crime.crime_id}</h2>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(crime.status)}`}>
                {crime.status}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition">
            <FaTimes size={24} />
          </button>
        </div>

        <div className="space-y-1">
          <Row icon={FaGavel} label="Type" value={crime.crime_type} color="text-blue-400" />
          <Row icon={FaCalendarAlt} label="Date" value={crime.crime_date} color="text-cyan-400" />
          <Row icon={FaClock} label="Time" value={crime.crime_time} color="text-cyan-400" />
          <Row icon={FaMapMarkerAlt} label="Location" value={crime.location ? `${crime.location.address || crime.location.city}, ${crime.location.district}` : "—"} color="text-green-400" />
          <Row icon={FaMapMarkerAlt} label="City" value={crime.location?.city} color="text-green-400" />
          <Row icon={FaMapMarkerAlt} label="District" value={crime.location?.district} color="text-green-400" />
          <Row icon={FaUser} label="Victim" value={crime.victim?.name ? `${crime.victim.name} (Age: ${crime.victim.age}, ${crime.victim.gender})` : "—"} color="text-amber-400" />
          <Row icon={FaUserSecret} label="Offender" value={crime.offender?.name ? `${crime.offender.name} (Age: ${crime.offender.age}, ${crime.offender.criminal_status})` : "—"} color="text-red-400" />
          <Row icon={FaBuilding} label="Station" value={crime.police_station?.station_name} color="text-purple-400" />
        </div>

        {evidence.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Evidence ({evidence.length})
            </h3>
            <div className="space-y-3">
              {evidence.map((ev) => (
                <div key={ev.evidence_id} className="bg-slate-800 rounded-xl p-4 border-l-4 border-blue-500">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-white font-semibold">{ev.evidence_type}</p>
                      <p className="text-slate-400 text-sm mt-1">{ev.description}</p>
                    </div>
                    <span className="text-slate-500 text-xs shrink-0 ml-4">{ev.collected_date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CrimeDetail;
