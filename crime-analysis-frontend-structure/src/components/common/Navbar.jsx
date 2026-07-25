import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBell, FaSearch } from "react-icons/fa";

function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const q = query.trim().toLowerCase();
    if (q.includes("crime") || q.includes("case") || q.includes("fir")) {
      navigate("/crime-details");
    } else if (q.includes("criminal") || q.includes("offender") || q.includes("wanted")) {
      navigate("/criminal-profile");
    } else if (q.includes("map") || q.includes("location") || q.includes("hotspot")) {
      navigate("/crime-maps");
    } else if (q.includes("chat") || q.includes("ai") || q.includes("assist")) {
      navigate("/chatbot");
    } else if (q.includes("predict") || q.includes("forecast")) {
      navigate("/prediction");
    } else if (q.includes("setting") || q.includes("password")) {
      navigate("/settings");
    } else {
      navigate("/dashboard");
    }
    setQuery("");
  };

  return (
    <div className="h-16 px-8 flex items-center justify-between" style={{ borderBottom: "1px solid rgba(201,168,76,0.08)", background: "rgba(8,14,26,0.9)" }}>
      <div />
      <div className="flex items-center gap-4">
        <form onSubmit={handleSearch} className="relative">
          <FaSearch className="absolute left-4 top-3.5 text-[#4A5C78]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search crimes, criminals, maps..."
            className="w-72 pl-12 py-2.5 text-sm rounded-xl"
            style={{ background: "rgba(14,22,40,0.8)", border: "1px solid rgba(139,155,180,0.1)" }}
          />
        </form>
        <button className="relative w-10 h-10 rounded-xl flex items-center justify-center transition" style={{ background: "rgba(14,22,40,0.8)", border: "1px solid rgba(139,155,180,0.1)" }}>
          <FaBell className="text-[#8B9BB4] text-sm" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
