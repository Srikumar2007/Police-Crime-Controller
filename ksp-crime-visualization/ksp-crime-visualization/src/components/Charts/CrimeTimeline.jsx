import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import useCrimeData from "../../hooks/useCrimeData";
import { getCrimeTimeline } from "../../services/api";
import Loader from "../Common/Loader";
import ErrorState from "../Common/ErrorState";

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="bg-ink-800 border border-brass-500/25 rounded-sm px-3 py-2 text-xs">
      <p className="text-paper-100">{item.payload.period}</p>
      <p className="text-brass-400 font-mono">{item.value.toLocaleString("en-IN")} cases</p>
    </div>
  );
};

/**
 * CrimeTimeline — crime occurrence by time of day
 * (Morning / Afternoon / Evening / Night).
 * Data source: GET /api/crime/timeline → [{ period, count }]
 */
export default function CrimeTimeline({ filters = {} }) {
  const { data, loading, error, refetch } = useCrimeData(getCrimeTimeline, filters);

  return (
    <div className="case-panel p-5 pt-7">
      <span className="case-tab">Time-of-Day</span>
      <h3 className="font-display text-sm tracking-wide text-paper-100 mb-3">
        Crime Timeline Analysis
      </h3>

      {loading && <Loader label="Loading timeline…" compact />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && (!data || data.length === 0) && (
        <ErrorState message="No timeline records returned." onRetry={refetch} />
      )}

      {!loading && !error && data && data.length > 0 && (
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={data} outerRadius={95}>
            <PolarGrid stroke="#1A2233" />
            <PolarAngleAxis dataKey="period" tick={{ fill: "#D9D3C4", fontSize: 11 }} />
            <PolarRadiusAxis tick={{ fill: "#5C6474", fontSize: 10 }} axisLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Radar
              dataKey="count"
              stroke="#3FA79A"
              fill="#3FA79A"
              fillOpacity={0.28}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
