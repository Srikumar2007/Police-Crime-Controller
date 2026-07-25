import { useState, useEffect } from "react";
import MainLayout from "../layouts/MainLayout";
import CrimeMap from "../components/maps/CrimeMap";
import HeatMap from "../components/maps/HeatMap";
import { getHotspots } from "../services/mapService";
import { getHotspotDetails } from "../services/crimeService";

function CrimeMaps() {
  const [hotspots, setHotspots] = useState([]);
  const [details, setDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState("heatmap");

  useEffect(() => {
    Promise.all([
      getHotspots().catch(() => []),
      getHotspotDetails().catch(() => []),
    ])
      .then(([h, d]) => {
        setHotspots(h);
        setDetails(d);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="w-1.5 h-8 rounded-full" style={{ background: "#C9A84C" }} />
            Crime Intelligence Map
          </h1>
          <p className="text-sm mt-1" style={{ color: "#8B9BB4" }}>
            Geographic crime distribution and hotspot analysis
          </p>
        </div>
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: "rgba(14,22,40,0.8)", border: "1px solid rgba(139,155,180,0.1)" }}>
          <button
            onClick={() => setView("markers")}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition"
            style={{
              background: view === "markers" ? "rgba(201,168,76,0.15)" : "transparent",
              color: view === "markers" ? "#C9A84C" : "#8B9BB4",
            }}
          >
            Markers
          </button>
          <button
            onClick={() => setView("heatmap")}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition"
            style={{
              background: view === "heatmap" ? "rgba(201,168,76,0.15)" : "transparent",
              color: view === "heatmap" ? "#C9A84C" : "#8B9BB4",
            }}
          >
            Heatmap
          </button>
        </div>
      </div>
      {view === "markers" ? (
        <CrimeMap hotspots={hotspots} loading={loading} />
      ) : (
        <HeatMap hotspots={hotspots} loading={loading} details={details} />
      )}
    </MainLayout>
  );
}

export default CrimeMaps;
