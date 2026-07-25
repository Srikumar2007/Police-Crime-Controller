import { useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

function HeatMap({ hotspots, loading, details }) {
  const defaultCenter = [12.9716, 77.5946];

  const getColor = (intensity) => {
    if (intensity >= 80) return "#EF4444";
    if (intensity >= 55) return "#F97316";
    if (intensity >= 30) return "#C9A84C";
    return "#3B82F6";
  };

  const markers = (hotspots || []).map((h) => ({
    lat: parseFloat(h.latitude) || defaultCenter[0],
    lng: parseFloat(h.longitude) || defaultCenter[1],
    intensity: h.intensity || 10,
  }));

  const detailList = details || [];

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <div className="grid lg:grid-cols-4 gap-0">
        {/* Map */}
        <div className="lg:col-span-3">
          {loading && (
            <div className="h-[600px] flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: "rgba(201,168,76,0.3)", borderTopColor: "transparent" }} />
            </div>
          )}
          {!loading && (
            <MapContainer
              center={defaultCenter}
              zoom={7}
              style={{ height: "600px", width: "100%" }}
            >
              <ChangeView center={defaultCenter} zoom={7} />
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
              {markers.length === 0 && (
                <CircleMarker center={defaultCenter} radius={20} fillColor="#3B82F6" fillOpacity={0.3}>
                  <Popup>No hotspot data available</Popup>
                </CircleMarker>
              )}
              {markers.map((m, i) => (
                <CircleMarker
                  key={i}
                  center={[m.lat, m.lng]}
                  radius={Math.max(m.intensity / 4, 6)}
                  fillColor={getColor(m.intensity)}
                  fillOpacity={0.6}
                  color={getColor(m.intensity)}
                  weight={2}
                >
                  <Popup>
                    <div className="text-center min-w-[150px]">
                      <strong className="text-sm">Crime Hotspot</strong><br />
                      <span className="text-xs">Intensity: {m.intensity}%</span><br />
                      <span style={{ fontSize: 10, color: "#888" }}>Lat: {m.lat.toFixed(4)}, Lng: {m.lng.toFixed(4)}</span>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          )}
          {/* Legend */}
          <div className="flex gap-6 p-4 justify-center text-xs" style={{ color: "#8B9BB4" }}>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: "#3B82F6" }} /> Low</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: "#C9A84C" }} /> Medium</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: "#F97316" }} /> High</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full" style={{ background: "#EF4444" }} /> Critical</span>
          </div>
        </div>

        {/* Stats Sidebar */}
        <div className="max-h-[600px] overflow-y-auto p-4" style={{ borderLeft: "1px solid rgba(201,168,76,0.06)" }}>
          <h3 className="text-white font-bold mb-4 text-sm flex items-center gap-2">
            <span className="w-1 h-4 rounded-full" style={{ background: "#C9A84C" }} />
            Hotspot Rankings
          </h3>
          {detailList.length === 0 && !loading && (
            <p className="text-[#4A5C78] text-xs text-center py-4">No data</p>
          )}
          {detailList.slice(0, 15).map((d, i) => {
            const riskColor =
              d.risk_level === "Critical" ? "#EF4444" :
              d.risk_level === "High" ? "#F97316" :
              d.risk_level === "Medium" ? "#C9A84C" :
              "#3B82F6";
            return (
              <div key={i} className="rounded-xl p-3 mb-2" style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)" }}>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white text-xs font-semibold">{d.city || d.district}</p>
                    <p className="text-xs" style={{ color: "#4A5C78" }}>{d.district}</p>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: `${riskColor}20`, color: riskColor }}>{d.risk_level}</span>
                </div>
                <div className="flex justify-between text-xs mt-2" style={{ color: "#8B9BB4" }}>
                  <span>{d.crime_count} cases</span>
                  <span>{d.intensity}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default HeatMap;
