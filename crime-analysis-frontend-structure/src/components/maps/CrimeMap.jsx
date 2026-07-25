import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ChangeView({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

function CrimeMap({ hotspots, loading }) {
  const defaultCenter = [11.9416, 79.8083];

  const markers = (hotspots || []).map((h) => ({
    lat: parseFloat(h.latitude) || defaultCenter[0],
    lng: parseFloat(h.longitude) || defaultCenter[1],
    intensity: h.intensity || 50,
  }));

  return (
    <div className="rounded-2xl overflow-hidden" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      {loading && (
        <div className="h-[600px] flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: "rgba(201,168,76,0.3)", borderTopColor: "transparent" }} />
        </div>
      )}
      {!loading && (
        <MapContainer
          center={defaultCenter}
          zoom={7}
          style={{ height: "600px", width: "100%", borderRadius: "16px" }}
        >
          <ChangeView center={defaultCenter} zoom={7} />
          <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
          {markers.length === 0 && (
            <Marker position={defaultCenter}>
              <Popup>No hotspot data available</Popup>
            </Marker>
          )}
          {markers.map((m, i) => (
            <Marker key={i} position={[m.lat, m.lng]}>
              <Popup>
                <div className="text-center">
                  <strong>Crime Hotspot</strong><br />
                  Intensity: {m.intensity}%
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}
    </div>
  );
}

export default CrimeMap;
