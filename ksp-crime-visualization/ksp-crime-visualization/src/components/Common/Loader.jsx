/**
 * Loader
 * Shown whenever a panel is waiting on a real API response.
 * Never render a chart with placeholder data — render this instead.
 */
export default function Loader({ label = "Retrieving records…", compact = false }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 text-mute-400 ${
        compact ? "py-6" : "py-16"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-brass-500/20" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brass-400 animate-spin" />
      </div>
      <p className="text-xs font-display tracking-[0.2em] uppercase">{label}</p>
    </div>
  );
}
