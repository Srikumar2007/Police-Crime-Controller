export default function Navbar({ onMenuClick, title = "Crime Intelligence Dashboard" }) {
  const officerName = localStorage.getItem("ksp_officer_name") || "Guest Analyst";

  return (
    <header className="h-16 sticky top-0 z-20 flex items-center justify-between gap-4 px-4 lg:px-6 border-b border-brass-500/10 bg-ink-950/85 backdrop-blur">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden h-9 w-9 flex items-center justify-center rounded-sm border border-brass-500/20 text-brass-400"
          aria-label="Toggle navigation"
        >
          <span className="block w-4 border-t border-current mb-1" />
          <span className="block w-4 border-t border-current mb-1" />
          <span className="block w-4 border-t border-current" />
        </button>
        <div className="min-w-0">
          <h1 className="font-display text-lg tracking-wide text-paper-100 truncate">{title}</h1>
          <p className="text-[11px] text-mute-400">Karnataka State Police · Live database feed</p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-display tracking-[0.15em] uppercase text-signal-teal border border-signal-teal/30 rounded-full px-2.5 py-1">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-teal" />
          Connected
        </span>
        <div className="text-right hidden sm:block">
          <p className="text-sm text-paper-100 leading-tight">{officerName}</p>
          <p className="text-[10px] text-mute-400">Badge verified</p>
        </div>
        <div className="h-9 w-9 rounded-full bg-ink-700 border border-brass-500/25 flex items-center justify-center text-brass-400 font-display text-xs">
          {officerName.charAt(0)}
        </div>
      </div>
    </header>
  );
}
