import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ResponsiveContainer,
} from "recharts";
import useCrimeData from "../../hooks/useCrimeData";
import { getCrimeAreas } from "../../services/api";
import { sortByValueDesc } from "../../utils/formatData";
import Loader from "../Common/Loader";
import ErrorState from "../Common/ErrorState";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink-800 border border-brass-500/25 rounded-sm px-3 py-2 text-xs">
      <p className="text-paper-100 mb-0.5">{label}</p>
      <p className="text-brass-400 font-mono">{payload[0].value.toLocaleString("en-IN")} cases</p>
    </div>
  );
};

/**
 * AreaCrimeBar — compares crime levels across districts/areas.
 * Data source: GET /api/crime/areas → [{ area, count }]
 */
export default function AreaCrimeBar({ filters = {} }) {
  const { data, loading, error, refetch } = useCrimeData(getCrimeAreas, filters);
  const sorted = sortByValueDesc(data, "count");
  const maxCount = sorted.length ? Math.max(...sorted.map((d) => d.count)) : 0;

  return (
    <div className="case-panel p-5 pt-7">
      <span className="case-tab">Area Comparison</span>
      <h3 className="font-display text-sm tracking-wide text-paper-100 mb-3">
        Area / District Crime Levels
      </h3>

      {loading && <Loader label="Loading area data…" compact />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && sorted.length === 0 && (
        <ErrorState message="No area-wise records returned." onRetry={refetch} />
      )}

      {!loading && !error && sorted.length > 0 && (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={sorted} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1A2233" horizontal={false} />
            <XAxis type="number" tick={{ fill: "#7A8290", fontSize: 11 }} axisLine={{ stroke: "#1A2233" }} tickLine={false} />
            <YAxis
              type="category"
              dataKey="area"
              tick={{ fill: "#D9D3C4", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={110}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(228,197,103,0.05)" }} />
            <Bar dataKey="count" radius={[0, 3, 3, 0]} barSize={16}>
              {sorted.map((entry) => (
                <Cell
                  key={entry.area}
                  fill={entry.count === maxCount ? "#C1443C" : "#C9A227"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
