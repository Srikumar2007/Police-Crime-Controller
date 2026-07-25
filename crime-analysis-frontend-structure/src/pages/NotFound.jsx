import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaShieldAlt } from "react-icons/fa";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#080E1A" }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="w-20 h-20 rounded-2xl police-badge-lg flex items-center justify-center mx-auto mb-6">
          <FaShieldAlt className="text-[#0C1425] text-4xl" />
        </div>
        <h1 className="text-7xl font-extrabold mb-4" style={{ color: "#C9A84C" }}>404</h1>
        <p className="text-xl mb-8" style={{ color: "#8B9BB4" }}>Page not found</p>
        <button
          onClick={() => navigate("/dashboard")}
          className="btn"
        >
          Back to Dashboard
        </button>
      </motion.div>
    </div>
  );
}

export default NotFound;
