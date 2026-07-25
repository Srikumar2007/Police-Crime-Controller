import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", code: "01" },
  { to: "/map", label: "Crime Map", code: "02" },
  { to: "/chatbot", label: "AI Chatbot", code: "03" },
  { to: "/criminal-profile", label: "Criminal Profile", code: "04" },
  { to: "/crime-details", label: "Crime Details", code: "05" },
];

export default function Sidebar({ open = true, onClose }) {
  return (
    <>
      {/* Mobile scrim */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 z-40 h-screen w-64 shrink-0 bg-ink-900 border-r border-brass-500/10
        transform transition-transform duration-200 ease-out
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="h-16 flex items-center gap-3 px-5 border-b border-brass-500/10">
          <div className="h-8 w-8 rounded-sm border border-brass-500/40 flex items-center justify-center text-brass-400 font-display text-xs">
            KSP
          </div>
          <div className="leading-tight">
            <p className="font-display text-sm tracking-[0.12em] text-paper-100">CRIME INTEL</p>
            <p className="text-[10px] text-mute-400 tracking-[0.15em] uppercase">Console</p>
          </div>
        </div>

        <nav className="p-3 flex flex-col gap-1.5 scrollbar-thin overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors ${
                  isActive
                    ? "bg-brass-500/10 text-brass-400"
                    : "text-mute-400 hover:text-paper-100 hover:bg-ink-800"
                }`
              }
            >
              <span className="data-mono text-[10px] text-mute-500 group-hover:text-brass-500">
                {item.code}
              </span>
              <span className="font-display tracking-wide">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-brass-500/10">
          <p className="text-[10px] text-mute-500 tracking-[0.15em] uppercase">
            Visualization · Testing · Docs
          </p>
          <p className="text-[10px] text-mute-500 mt-0.5">Module lead — Naviya</p>
        </div>
      </aside>
    </>
  );
}
