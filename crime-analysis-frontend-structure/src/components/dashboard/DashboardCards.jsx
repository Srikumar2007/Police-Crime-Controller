import { FaShieldAlt, FaCheckCircle, FaClock, FaExclamationTriangle } from "react-icons/fa";
import { motion } from "framer-motion";
import { formatNumber } from "../../utils/helpers";

function DashboardCards({ stats }) {
  const cards = [
    {
      title: "Total Crimes",
      value: stats ? formatNumber(stats.totalCrimes) : "—",
      sub: "All reported cases",
      icon: <FaShieldAlt size={24} />,
      accent: "#3B82F6",
      bg: "rgba(59,130,246,0.08)",
    },
    {
      title: "Solved Cases",
      value: stats ? formatNumber(stats.solvedCases) : "—",
      sub: "Cases resolved",
      icon: <FaCheckCircle size={24} />,
      accent: "#22C55E",
      bg: "rgba(34,197,94,0.08)",
    },
    {
      title: "Pending Cases",
      value: stats ? formatNumber(stats.pendingCases) : "—",
      sub: "Awaiting resolution",
      icon: <FaClock size={24} />,
      accent: "#F59E0B",
      bg: "rgba(245,158,11,0.08)",
    },
    {
      title: "High Risk Areas",
      value: stats ? formatNumber(stats.highRiskAreas) : "—",
      sub: "Zones under watch",
      icon: <FaExclamationTriangle size={24} />,
      accent: "#EF4444",
      bg: "rgba(239,68,68,0.08)",
    },
  ];

  return (
    <div className="grid xl:grid-cols-4 md:grid-cols-2 gap-5">
      {cards.map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -4 }}
          className="stat-card"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[#8B9BB4] text-xs font-semibold tracking-wider uppercase">{card.title}</p>
              {stats ? (
                <h1 className="text-4xl font-bold mt-3 text-white">{card.value}</h1>
              ) : (
                <div className="w-20 h-8 rounded-lg mt-3 animate-pulse" style={{ background: "rgba(139,155,180,0.08)" }} />
              )}
              {stats ? (
                <span className="inline-block mt-3 text-xs font-medium" style={{ color: card.accent }}>{card.sub}</span>
              ) : (
                <div className="w-16 h-3 rounded mt-3 animate-pulse" style={{ background: "rgba(139,155,180,0.08)" }} />
              )}
            </div>
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ background: card.bg, color: card.accent }}
            >
              {card.icon}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default DashboardCards;
