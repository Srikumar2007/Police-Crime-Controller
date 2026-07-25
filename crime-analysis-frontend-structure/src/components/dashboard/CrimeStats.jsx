import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const colors = ["#C9A84C", "#3B82F6", "#22C55E", "#EF4444", "#8B5CF6", "#EC4899", "#06B6D4", "#F97316"];

function CrimeStats({ categories }) {
  const data = (categories || []).map((c) => ({
    name: c.name,
    value: c.value,
  }));

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <h2 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full" style={{ background: "#C9A84C" }} />
        Crime Distribution
      </h2>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data.length > 0 ? data : [{ name: "No Data", value: 1 }]}
            outerRadius={100}
            innerRadius={50}
            dataKey="value"
            stroke="none"
          >
            {(data.length > 0 ? data : [{ name: "No Data", value: 1 }]).map((_, i) => (
              <Cell key={i} fill={colors[i % colors.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-2 justify-center">
        {data.slice(0, 6).map((item, i) => (
          <div key={i} className="flex items-center gap-1.5 text-xs text-[#8B9BB4]">
            <span className="w-2 h-2 rounded-full" style={{ background: colors[i % colors.length] }} />
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CrimeStats;
