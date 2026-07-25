import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import useCrimeData from "../../hooks/useCrimeData";
import { getCrimeTrends } from "../../services/api";
import Loader from "../Common/Loader";
import ErrorState from "../Common/ErrorState";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-800 border border-brass-500/25 rounded-sm px-3 py-2 text-xs">
      <p className="text-mute-400 mb-0.5">{label}</p>
      <p className="text-brass-400 font-mono">{payload[0].value.toLocaleString("en-IN")} cases</p>
    </div>
  );
};

/**
 * CrimeTrendChart — monthly crime growth pattern.
 * Data source: GET /api/crime/trends → [{ month, count }]
 */
export default function CrimeTrendChart({ filters = {} }) {
  const { data, loading, error, refetch } = useCrimeData(getCrimeTrends, filters);

  return (
    <div className="case-panel p-5 pt-7">
      <span className="case-tab">Crime Trend</span>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-sm tracking-wide text-paper-100">
          Monthly Crime Growth
        </h3>
      </div>

      {loading && <Loader label="Loading trend data…" compact />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && (!data || data.length === 0) && (
        <ErrorState message="No trend records returned for this period." onRetry={refetch} />
      )}

      {!loading && !error && data && data.length > 0 && (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data} margin={{ top: 5, right: 12, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1A2233" />
            <XAxis dataKey="month" tick={{ fill: "#7A8290", fontSize: 11 }} axisLine={{ stroke: "#1A2233" }} tickLine={false} />
            <YAxis tick={{ fill: "#7A8290", fontSize: 11 }} axisLine={{ stroke: "#1A2233" }} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#E4C567"
              strokeWidth={2}
              dot={{ r: 3, fill: "#0B0F16", stroke: "#E4C567", strokeWidth: 2 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
