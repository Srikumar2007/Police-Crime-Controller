import { useState } from "react";
import { motion } from "framer-motion";
import { FaShieldAlt, FaUser, FaLock, FaUserPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import * as authService from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(username, password);
      } else {
        await authService.register(username, password, "officer", name || username);
        await login(username, password);
      }
      navigate("/dashboard");
    } catch (err) {
      const msg =
        err.response?.data?.detail || "Something went wrong. Try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(mode === "login" ? "register" : "login");
    setError("");
  };

  return (
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center" style={{ background: "linear-gradient(135deg, #080E1A 0%, #0C1425 50%, #0A1020 100%)" }}>
      {/* Background accents */}
      <div className="absolute w-[500px] h-[500px] rounded-full blur-[200px] opacity-15 top-[-200px] left-[-100px]" style={{ background: "radial-gradient(circle, #C9A84C, transparent)" }} />
      <div className="absolute w-[400px] h-[400px] rounded-full blur-[200px] opacity-10 bottom-[-150px] right-[-100px]" style={{ background: "radial-gradient(circle, #3B82F6, transparent)" }} />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <motion.div
        key={mode}
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass w-[440px] p-10 z-10"
      >
        {/* Badge */}
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-2xl police-badge-lg flex items-center justify-center rotate-3">
            <FaShieldAlt className="text-[#0C1425] text-4xl" />
          </div>
        </div>

        <h1 className="text-center text-3xl font-extrabold mt-6 text-white tracking-wide">
          KARNATAKA POLICE
        </h1>
        <p className="text-center text-[#8B9BB4] mt-2 text-sm tracking-wider uppercase font-medium">
          Crime Intelligence Platform
        </p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          {error && (
            <div className="bg-red-500/15 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {mode === "register" && (
            <div className="relative">
              <FaUserPlus className="absolute left-4 top-4 text-[#8B9BB4]" />
              <input
                type="text"
                placeholder="Full Name"
                className="pl-12"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div className="relative">
            <FaUser className="absolute left-4 top-4 text-[#8B9BB4]" />
            <input
              type="text"
              placeholder="Username"
              className="pl-12"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-4 top-4 text-[#8B9BB4]" />
            <input
              type="password"
              placeholder="Password"
              className="pl-12"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn disabled:opacity-60"
          >
            {loading
              ? "AUTHENTICATING..."
              : mode === "login"
              ? "SIGN IN"
              : "REGISTER"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={switchMode}
            className="text-[#C9A84C] hover:text-[#D4B45C] text-sm transition font-medium"
          >
            {mode === "login"
              ? "Don't have an account? Register"
              : "Already have an account? Sign In"}
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-[#4A5C78]">
          Karnataka State Police — Crime Intelligence Dashboard &copy; 2026
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
