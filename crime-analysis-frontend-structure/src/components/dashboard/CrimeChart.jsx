import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid } from "recharts";

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function CrimeChart({ trends }) {
  const data = (trends || []).map((t) => ({
    month: monthNames[t.month - 1] || `M${t.month}`,
    value: t.count,
  }));

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <h2 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full" style={{ background: "#C9A84C" }} />
        Crime Trend
      </h2>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data.length > 0 ? data : [{ month: "No Data", value: 0 }]}>
          <defs>
            <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#C9A84C" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,155,180,0.06)" />
          <XAxis dataKey="month" stroke="#4A5C78" fontSize={12} />
          <Tooltip
            contentStyle={{ background: "#0E1628", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, color: "#F1F5F9" }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#C9A84C"
            fill="url(#goldGrad)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CrimeChart;
