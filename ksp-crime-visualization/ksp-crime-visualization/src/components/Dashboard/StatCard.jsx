import { formatNumber } from "../../utils/formatData";

const ACCENTS = {
  brass: "text-brass-400 border-brass-500/25",
  alert: "text-alert-400 border-alert-500/25",
  teal: "text-signal-teal border-signal-teal/25",
};

/**
 * StatCard
 * Renders one KPI. `value` must come from the /api/crime/statistics
 * response — pass `loading` while the request is in flight so this never
 * shows a stale or fabricated number.
 */
export default function StatCard({ label, value, accent = "brass", suffix = "", icon }) {
  const accentClass = ACCENTS[accent] || ACCENTS.brass;

  return (
    <div className="case-panel px-5 pt-6 pb-4">
      <span className="case-tab">{label}</span>
      <div className="flex items-end justify-between">
        <p className={`font-display text-3xl data-mono ${accentClass.split(" ")[0]}`}>
          {value === null || value === undefined ? (
            <span className="text-mute-500 text-lg">—</span>
          ) : (
            <>
              {formatNumber(value)}
              {suffix && <span className="text-base text-mute-400 ml-1">{suffix}</span>}
            </>
          )}
        </p>
        {icon && (
          <div className={`h-9 w-9 rounded-full border flex items-center justify-center ${accentClass}`}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
