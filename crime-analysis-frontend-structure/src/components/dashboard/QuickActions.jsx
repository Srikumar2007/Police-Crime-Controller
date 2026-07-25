import { useNavigate } from "react-router-dom";
import { FaPlus, FaMap, FaRobot, FaUserSecret } from "react-icons/fa";

function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    { title: "Add Crime", icon: <FaPlus />, path: "/crime-details?add=true", color: "#3B82F6" },
    { title: "Crime Map", icon: <FaMap />, path: "/crime-maps", color: "#22C55E" },
    { title: "AI Assistant", icon: <FaRobot />, path: "/chatbot", color: "#C9A84C" },
    { title: "Criminals", icon: <FaUserSecret />, path: "/criminal-profile", color: "#EF4444" },
  ];

  return (
    <div className="rounded-2xl p-6" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-1 h-5 rounded-full" style={{ background: "#C9A84C" }} />
        Quick Actions
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((item, index) => (
          <button
            key={index}
            onClick={() => navigate(item.path)}
            className="rounded-2xl h-24 flex flex-col justify-center items-center text-white transition-all hover:scale-[1.02]"
            style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)" }}
          >
            <div className="text-2xl mb-2" style={{ color: item.color }}>{item.icon}</div>
            <span className="text-sm font-semibold">{item.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;
