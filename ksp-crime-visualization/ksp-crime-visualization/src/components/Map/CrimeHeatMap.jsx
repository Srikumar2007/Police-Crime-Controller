import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet.heat";
import useCrimeData from "../../hooks/useCrimeData";
import { getCrimeHotspots } from "../../services/api";
import { intensityToColor } from "../../utils/formatData";
import Loader from "../Common/Loader";
import ErrorState from "../Common/ErrorState";

// Default center: Karnataka (roughly Bengaluru), used only to frame the
// map before real hotspot coordinates arrive from the API.
const KARNATAKA_CENTER = [15.3173, 75.7139];
const DEFAULT_ZOOM = 7;

/** Internal layer that draws the leaflet.heat overlay from live points. */
function HeatLayer({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!points || points.length === 0) return undefined;

    const heatPoints = points.map((p) => [p.latitude, p.longitude, (p.intensity ?? 50) / 100]);
    const heatLayer = L.heatLayer(heatPoints, {
      radius: 28,
      blur: 22,
      maxZoom: 12,
      gradient: { 0.2: "#3FA79A", 0.5: "#E4C567", 0.85: "#C1443C" },
    });
    heatLayer.addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, points]);

  return null;
}

/**
 * CrimeHeatMap — geographic crime density.
 * Data source: GET /api/crime/hotspots → [{ latitude, longitude, intensity }]
 */
export default function CrimeHeatMap({ filters = {} }) {
  const { data, loading, error, refetch } = useCrimeData(getCrimeHotspots, filters);

  const points = useMemo(() => data || [], [data]);
  const center = points.length
    ? [points[0].latitude, points[0].longitude]
    : KARNATAKA_CENTER;

  return (
    <div className="case-panel p-5 pt-7">
      <span className="case-tab">Hotspot Map</span>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-sm tracking-wide text-paper-100">
          Crime Hotspot Heatmap
        </h3>
        <div className="hidden sm:flex items-center gap-3 text-[10px] text-mute-400">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-signal-teal" /> Low
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-brass-400" /> Medium
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-alert-500" /> High
          </span>
        </div>
      </div>

      {loading && <Loader label="Pulling hotspot coordinates…" compact />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && points.length === 0 && (
        <ErrorState message="No hotspot coordinates returned for this filter." onRetry={refetch} />
      )}

      {!loading && !error && points.length > 0 && (
        <div className="rounded-sm overflow-hidden border border-brass-500/15">
          <MapContainer
            center={center}
            zoom={DEFAULT_ZOOM}
            scrollWheelZoom
            style={{ height: 380, width: "100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <HeatLayer points={points} />
            {points.map((p, idx) => (
              <CircleMarker
                key={`${p.latitude}-${p.longitude}-${idx}`}
                center={[p.latitude, p.longitude]}
                radius={5}
                pathOptions={{
                  color: intensityToColor(p.intensity ?? 50),
                  fillOpacity: 0.8,
                }}
              >
                <Popup>
                  <div className="text-xs">
                    <p className="font-semibold">Intensity: {p.intensity ?? "—"}</p>
                    <p className="font-mono">
                      {p.latitude.toFixed(4)}, {p.longitude.toFixed(4)}
                    </p>
                    {p.area && <p>{p.area}</p>}
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      )}
    </div>
  );
}
