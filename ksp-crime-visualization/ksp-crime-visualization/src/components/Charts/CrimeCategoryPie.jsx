import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import useCrimeData from "../../hooks/useCrimeData";
import { getCrimeCategories } from "../../services/api";
import Loader from "../Common/Loader";
import ErrorState from "../Common/ErrorState";

// Dossier palette cycled across slices — brass, teal, alert, then muted steps.
const SLICE_COLORS = ["#E4C567", "#3FA79A", "#C1443C", "#7A8290", "#A6821C", "#5C6474"];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="bg-ink-800 border border-brass-500/25 rounded-sm px-3 py-2 text-xs">
      <p className="text-paper-100">{item.name}</p>
      <p className="text-brass-400 font-mono">{item.value.toLocaleString("en-IN")} cases</p>
    </div>
  );
};

/**
 * CrimeCategoryPie — crime distribution by type.
 * Data source: GET /api/crime/categories → [{ name, value }]
 */
export default function CrimeCategoryPie({ filters = {} }) {
  const { data, loading, error, refetch } = useCrimeData(getCrimeCategories, filters);

  return (
    <div className="case-panel p-5 pt-7">
      <span className="case-tab">Category Split</span>
      <h3 className="font-display text-sm tracking-wide text-paper-100 mb-3">
        Crime Distribution by Type
      </h3>

      {loading && <Loader label="Loading categories…" compact />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && (!data || data.length === 0) && (
        <ErrorState message="No category data returned." onRetry={refetch} />
      )}

      {!loading && !error && data && data.length > 0 && (
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={95}
              paddingAngle={2}
              stroke="#0B0F16"
              strokeWidth={2}
            >
              {data.map((entry, index) => (
                <Cell key={entry.name || index} fill={SLICE_COLORS[index % SLICE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 11, color: "#7A8290" }}
              iconType="circle"
              iconSize={8}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
