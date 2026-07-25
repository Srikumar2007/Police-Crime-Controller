import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Layout/Sidebar";
import Navbar from "./components/Layout/Navbar";
import Dashboard from "./pages/Dashboard";
import ModulePlaceholder from "./pages/ModulePlaceholder";

const TITLES = {
  "/": "Crime Intelligence Dashboard",
  "/map": "Crime Map",
  "/chatbot": "AI Chatbot",
  "/criminal-profile": "Criminal Profile",
  "/crime-details": "Crime Details",
};

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex bg-ink-950">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 min-w-0">
        <Navbar onMenuClick={() => setSidebarOpen(true)} title={TITLES[location.pathname] || "KSP Console"} />

        <main className="scrollbar-thin">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route
              path="/map"
              element={<ModulePlaceholder title="Full Crime Map Page" owner="Frontend Developer" />}
            />
            <Route
              path="/chatbot"
              element={<ModulePlaceholder title="Conversational AI Chatbot" owner="AI Chatbot Developer" />}
            />
            <Route
              path="/criminal-profile"
              element={<ModulePlaceholder title="Criminal Profile" owner="Backend Developer" />}
            />
            <Route
              path="/crime-details"
              element={<ModulePlaceholder title="Crime Details" owner="Backend Developer" />}
            />
          </Routes>
        </main>
      </div>
    </div>
  );
}
