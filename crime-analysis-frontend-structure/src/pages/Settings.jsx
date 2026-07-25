import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaUser,
  FaUserTag,
  FaKey,
  FaSignOutAlt,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../hooks/useAuth";
import api from "../services/api";

function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get("/auth/me")
      .then((res) => setProfile(res.data))
      .catch(() => setProfile(null));
  }, []);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (newPassword.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    setSaving(true);
    try {
      await api.post("/auth/change-password", {
        old_password: oldPassword,
        new_password: newPassword,
      });
      setMessage("Password changed successfully");
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to change password");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <span className="w-1.5 h-8 rounded-full" style={{ background: "#C9A84C" }} />
          Settings
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-6"
          style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}
        >
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-2xl police-badge-lg flex items-center justify-center">
              <FaShieldAlt className="text-[#0C1425] text-3xl" />
            </div>
            <h2 className="text-xl font-bold text-white mt-4">
              {profile?.username || user?.name || "User"}
            </h2>
            <span className="px-4 py-1 rounded-full text-sm mt-2 font-semibold" style={{ background: "rgba(201,168,76,0.12)", color: "#C9A84C" }}>
              {profile?.role || user?.role || "Officer"}
            </span>
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 rounded-xl p-3" style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)" }}>
              <FaUser className="text-sm" style={{ color: "#C9A84C" }} />
              <div>
                <p className="text-xs" style={{ color: "#8B9BB4" }}>Username</p>
                <p className="text-white font-medium text-sm">{profile?.username || "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-xl p-3" style={{ background: "rgba(14,22,40,0.6)", border: "1px solid rgba(139,155,180,0.06)" }}>
              <FaUserTag className="text-sm" style={{ color: "#3B82F6" }} />
              <div>
                <p className="text-xs" style={{ color: "#8B9BB4" }}>Role</p>
                <p className="text-white font-medium text-sm capitalize">{profile?.role || "—"}</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full mt-6 flex items-center justify-center gap-3 rounded-xl py-3 transition text-sm font-semibold"
            style={{ background: "rgba(239,68,68,0.1)", color: "#EF4444", border: "1px solid rgba(239,68,68,0.15)" }}
          >
            <FaSignOutAlt size={14} />
            Logout
          </button>
        </motion.div>

        {/* Change Password Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 rounded-2xl p-8"
          style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}
        >
          <h2 className="text-xl font-bold text-white flex items-center gap-3 mb-8">
            <FaKey style={{ color: "#C9A84C" }} />
            Change Password
          </h2>

          <form onSubmit={handleChangePassword} className="space-y-5 max-w-lg">
            {message && (
              <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm" style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", color: "#22C55E" }}>
                <FaCheckCircle />
                {message}
              </div>
            )}
            {error && (
              <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#EF4444" }}>
                <FaTimesCircle />
                {error}
              </div>
            )}

            <div>
              <label className="text-xs font-semibold tracking-wider uppercase block mb-2" style={{ color: "#8B9BB4" }}>Current Password</label>
              <input
                type="password"
                placeholder="Enter current password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold tracking-wider uppercase block mb-2" style={{ color: "#8B9BB4" }}>New Password</label>
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-xs font-semibold tracking-wider uppercase block mb-2" style={{ color: "#8B9BB4" }}>Confirm New Password</label>
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn disabled:opacity-60"
            >
              {saving ? "SAVING..." : "UPDATE PASSWORD"}
            </button>
          </form>
        </motion.div>
      </div>
    </MainLayout>
  );
}

export default Settings;
