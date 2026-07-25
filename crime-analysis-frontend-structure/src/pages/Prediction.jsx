import { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  Cell,
} from "recharts";
import { FaBrain, FaChartLine, FaExclamationTriangle, FaArrowUp, FaArrowDown, FaMinus } from "react-icons/fa";
import MainLayout from "../layouts/MainLayout";
import { getPrediction } from "../services/crimeService";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const COLORS = ["#C9A84C", "#3B82F6", "#22C55E", "#EF4444", "#8B5CF6", "#EC4899", "#06B6D4", "#F97316", "#14B8A6"];

function Prediction() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPrediction()
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <MainLayout>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="w-1.5 h-8 rounded-full" style={{ background: "#C9A84C" }} />
            Crime Prediction
          </h1>
        </div>
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: "rgba(201,168,76,0.3)", borderTopColor: "transparent" }} />
        </div>
      </MainLayout>
    );
  }

  if (!data) {
    return (
      <MainLayout>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="w-1.5 h-8 rounded-full" style={{ background: "#C9A84C" }} />
            Crime Prediction
          </h1>
        </div>
        <div className="rounded-2xl p-8 text-center" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
          <p className="text-[#4A5C78]">No prediction data available</p>
        </div>
      </MainLayout>
    );
  }

  const chartData = [
    ...data.historical.map((h) => ({
      name: `${monthNames[h.month - 1]} ${h.year}`,
      actual: h.count,
      predicted: null,
    })),
    ...data.predicted.map((p) => ({
      name: `${monthNames[p.month - 1]} ${p.year}`,
      actual: null,
      predicted: p.predicted_count,
    })),
  ];

  const totalHistorical = data.historical.reduce((s, h) => s + h.count, 0);
  const totalPredicted = data.predicted.reduce((s, p) => s + p.predicted_count, 0);
  const trendIcon =
    data.overall_trend === "increasing" ? (
      <FaArrowUp style={{ color: "#EF4444" }} />
    ) : data.overall_trend === "decreasing" ? (
      <FaArrowDown style={{ color: "#22C55E" }} />
    ) : (
      <FaMinus style={{ color: "#C9A84C" }} />
    );
  const trendColor =
    data.overall_trend === "increasing" ? "#EF4444" : data.overall_trend === "decreasing" ? "#22C55E" : "#C9A84C";

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <span className="w-1.5 h-8 rounded-full" style={{ background: "#C9A84C" }} />
          Crime Prediction
        </h1>
        <p className="text-sm mt-1" style={{ color: "#8B9BB4" }}>AI-powered trend analysis and 6-month forecasting</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        <div className="stat-card">
          <p className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Overall Trend</p>
          <div className="flex items-center gap-3 mt-3">
            {trendIcon}
            <span className="text-2xl font-bold capitalize" style={{ color: trendColor }}>{data.overall_trend}</span>
          </div>
          <p className="text-xs mt-2 font-mono" style={{ color: "#4A5C78" }}>Slope: {data.slope > 0 ? "+" : ""}{data.slope} cases/month</p>
        </div>
        <div className="stat-card">
          <p className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Historical Cases</p>
          <p className="text-3xl font-bold text-white mt-3">{totalHistorical}</p>
          <p className="text-xs mt-2" style={{ color: "#4A5C78" }}>{data.historical.length} months recorded</p>
        </div>
        <div className="stat-card">
          <p className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#8B9BB4" }}>Predicted (Next 6 Months)</p>
          <p className="text-3xl font-bold mt-3" style={{ color: "#C9A84C" }}>{totalPredicted}</p>
          <p className="text-xs mt-2" style={{ color: "#4A5C78" }}>Based on linear trend extrapolation</p>
        </div>
      </div>

      {/* Trend Chart */}
      <div className="rounded-2xl p-6 mb-8" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
        <h2 className="text-white text-lg font-bold mb-6 flex items-center gap-3">
          <span className="w-1 h-5 rounded-full" style={{ background: "#C9A84C" }} />
          Historical + Predicted Trend
        </h2>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C9A84C" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#C9A84C" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="predGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,155,180,0.06)" />
            <XAxis dataKey="name" stroke="#4A5C78" fontSize={11} angle={-35} textAnchor="end" height={60} />
            <YAxis stroke="#4A5C78" fontSize={11} />
            <Tooltip
              contentStyle={{ background: "#0E1628", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12, color: "#F1F5F9" }}
            />
            <Legend />
            <Area type="monotone" dataKey="actual" stroke="#C9A84C" fill="url(#actualGrad)" strokeWidth={2} name="Actual" connectNulls={false} />
            <Area type="monotone" dataKey="predicted" stroke="#3B82F6" fill="url(#predGrad)" strokeWidth={2} strokeDasharray="6 3" name="Predicted" connectNulls={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Category Predictions */}
        <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
          <h2 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
            <span className="w-1 h-5 rounded-full" style={{ background: "#EF4444" }} />
            Category Risk Analysis
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data.category_predictions} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139,155,180,0.06)" />
              <XAxis type="number" stroke="#4A5C78" fontSize={11} />
              <YAxis dataKey="crime_type" type="category" width={90} stroke="#4A5C78" fontSize={11} />
              <Tooltip
                contentStyle={{ background: "#0E1628", border: "1px solid rgba(201,168,76,0.15)", borderRadius: 12 }}
              />
              <Bar dataKey="risk_score" name="Risk Score" radius={[0, 6, 6, 0]}>
                {data.category_predictions.map((entry, index) => (
                  <Cell key={index} fill={entry.risk_score >= 60 ? "#EF4444" : entry.risk_score >= 35 ? "#C9A84C" : "#3B82F6"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {data.category_predictions.map((cat) => (
              <div key={cat.crime_type} className="flex justify-between items-center rounded-xl p-3" style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)" }}>
                <div>
                  <p className="text-white font-semibold text-sm">{cat.crime_type}</p>
                  <p className="text-xs" style={{ color: "#4A5C78" }}>Current: {cat.current_count} | Predicted: {cat.predicted_next_6m}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{
                    background: cat.trend === "increasing" ? "rgba(239,68,68,0.12)" : cat.trend === "decreasing" ? "rgba(34,197,94,0.12)" : "rgba(201,168,76,0.12)",
                    color: cat.trend === "increasing" ? "#EF4444" : cat.trend === "decreasing" ? "#22C55E" : "#C9A84C",
                  }}>
                    {cat.trend === "increasing" ? "↑" : cat.trend === "decreasing" ? "↓" : "→"} {cat.trend}
                  </span>
                  <span className="text-sm font-bold" style={{
                    color: cat.risk_score >= 60 ? "#EF4444" : cat.risk_score >= 35 ? "#C9A84C" : "#3B82F6"
                  }}>
                    {cat.risk_score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Area Risk */}
        <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
          <h2 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
            <FaExclamationTriangle style={{ color: "#F59E0B" }} />
            Area Risk Assessment
          </h2>
          <div className="space-y-3">
            {data.area_risks.map((area) => {
              const riskColor =
                area.risk_level === "Critical" ? "#EF4444" : area.risk_level === "High" ? "#F97316" : area.risk_level === "Medium" ? "#C9A84C" : "#3B82F6";
              return (
                <div key={area.area} className="rounded-xl p-4" style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)" }}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-semibold text-sm">{area.area}</span>
                    <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: `${riskColor}20`, color: riskColor }}>
                      {area.risk_level}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs mb-2" style={{ color: "#4A5C78" }}>
                    <span>{area.current_cases} cases ({area.share_pct}%)</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(139,155,180,0.08)" }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(area.share_pct * 3, 100)}%`, background: riskColor }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Prediction;
