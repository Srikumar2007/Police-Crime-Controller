import { getSolveRate, formatPercent } from "../../utils/formatData";

export default function DashboardHeader({ stats, lastUpdated }) {
  const solveRate = getSolveRate(stats);

  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-6">
      <div>
        <p className="text-[11px] tracking-[0.2em] uppercase text-brass-400 font-display mb-1">
          Case File Overview
        </p>
        <h2 className="font-display text-2xl text-paper-100">
          State-wide crime activity
        </h2>
        <p className="text-sm text-mute-400 mt-1">
          {solveRate !== null
            ? `Current solve rate: ${formatPercent(solveRate, { alreadyPercent: true })}`
            : "Solve rate will appear once statistics load."}
        </p>
      </div>
      {lastUpdated && (
        <p className="text-[11px] text-mute-500 font-mono">
          Synced {new Date(lastUpdated).toLocaleTimeString("en-IN")}
        </p>
      )}
    </div>
  );
}
