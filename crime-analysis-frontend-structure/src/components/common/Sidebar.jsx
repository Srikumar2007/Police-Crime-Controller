import {
  FaHome,
  FaClipboardList,
  FaUserSecret,
  FaMapMarkedAlt,
  FaRobot,
  FaBrain,
  FaCog,
  FaShieldAlt,
  FaSignOutAlt,
} from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../hooks/useAuth";
import { getInitials } from "../../utils/helpers";

const menus = [
  { title: "Dashboard", path: "/dashboard", icon: <FaHome /> },
  { title: "Crime Cases", path: "/crime-details", icon: <FaClipboardList /> },
  { title: "Criminals", path: "/criminal-profile", icon: <FaUserSecret /> },
  { title: "Crime Map", path: "/crime-maps", icon: <FaMapMarkedAlt /> },
  { title: "Prediction", path: "/prediction", icon: <FaBrain /> },
  { title: "AI Assistant", path: "/chatbot", icon: <FaRobot /> },
  { title: "Settings", path: "/settings", icon: <FaCog /> },
];

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <motion.div
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-72 min-h-screen flex flex-col justify-between"
      style={{ background: "linear-gradient(180deg, #0C1425 0%, #0A1020 100%)", borderRight: "1px solid rgba(201,168,76,0.1)" }}
    >
      <div>
        {/* Badge Header */}
        <div className="flex items-center gap-4 p-7 mx-4 mt-4 rounded-2xl" style={{ background: "linear-gradient(135deg, rgba(201,168,76,0.08), rgba(201,168,76,0.02))", border: "1px solid rgba(201,168,76,0.12)" }}>
          <div className="w-14 h-14 rounded-2xl police-badge flex items-center justify-center">
            <FaShieldAlt className="text-[#0C1425] text-2xl" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white tracking-wide">KSP CRIME AI</h1>
            <p className="text-[#8B9BB4] text-xs font-medium tracking-wider uppercase">Intelligence System</p>
          </div>
        </div>

        {/* Nav Items */}
        <div className="mt-8 px-3">
          {menus.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-3.5 rounded-xl mb-2 transition-all duration-300 ${
                  isActive
                    ? "sidebar-active"
                    : "text-[#8B9BB4] hover:bg-[rgba(201,168,76,0.06)] hover:text-white"
                }`
              }
            >
              <span className="text-lg w-5 text-center">{item.icon}</span>
              <span className="font-medium text-sm">{item.title}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* User Profile */}
      <div className="p-5 mx-3 mb-4 rounded-2xl" style={{ background: "rgba(201,168,76,0.04)", border: "1px solid rgba(201,168,76,0.08)" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl police-badge flex items-center justify-center text-[#0C1425] font-bold text-sm">
              {getInitials(user?.name || user?.username || "Inspector")}
            </div>
            <div>
              <h2 className="text-white font-semibold text-sm">
                {user?.name || user?.username || "Inspector"}
              </h2>
              <p className="text-[#8B9BB4] text-xs">
                {user?.role || "Administrator"}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="text-[#8B9BB4] hover:text-red-400 transition p-2 rounded-lg hover:bg-red-500/10"
            title="Logout"
          >
            <FaSignOutAlt size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default Sidebar;
