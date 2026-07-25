import { useAuth } from "../../hooks/useAuth";

function DashboardHeader() {
  const { user } = useAuth();
  const now = new Date();
  const greeting =
    now.getHours() < 12 ? "Good Morning" : now.getHours() < 17 ? "Good Afternoon" : "Good Evening";
  const dateStr = now.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 text-xs text-[#8B9BB4] font-medium tracking-wider uppercase mb-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        Operations Center &mdash; {dateStr}
      </div>
      <h1 className="text-4xl font-bold text-white">
        {greeting}, <span style={{ color: "#C9A84C" }}>{user?.name || user?.username || "Inspector"}</span>
      </h1>
      <p className="text-[#8B9BB4] mt-2">
        Monitor, Analyze and Investigate Crime Activities
      </p>
    </div>
  );
}

export default DashboardHeader;
