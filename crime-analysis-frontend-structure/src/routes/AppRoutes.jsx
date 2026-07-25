import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import CrimeDetails from "../pages/CrimeDetails";
import CriminalProfile from "../pages/CriminalProfile";
import CrimeMaps from "../pages/CrimeMaps";
import Chatbot from "../pages/Chatbot";
import Prediction from "../pages/Prediction";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";
import ProtectedRoute from "../components/common/ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/crime-details" element={<ProtectedRoute><CrimeDetails /></ProtectedRoute>} />
        <Route path="/criminal-profile" element={<ProtectedRoute><CriminalProfile /></ProtectedRoute>} />
        <Route path="/crime-maps" element={<ProtectedRoute><CrimeMaps /></ProtectedRoute>} />
        <Route path="/chatbot" element={<ProtectedRoute><Chatbot /></ProtectedRoute>} />
        <Route path="/prediction" element={<ProtectedRoute><Prediction /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
