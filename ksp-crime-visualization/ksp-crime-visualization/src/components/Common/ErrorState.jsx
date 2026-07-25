/**
 * ErrorState
 * Rendered instead of a chart/map whenever its backend call fails.
 * Per the project's data requirement, we never fall back to fake values —
 * we tell the officer the feed is down and offer a retry.
 */
export default function ErrorState({
  message = "This panel could not reach the crime database.",
  onRetry,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 text-center px-4">
      <div className="stamp-outline h-10 w-10 flex items-center justify-center text-alert-400 font-display text-lg">
        !
      </div>
      <p className="text-sm text-paper-300 max-w-xs">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-1 text-xs font-display tracking-[0.15em] uppercase text-brass-400 border border-brass-500/30 px-3 py-1.5 rounded-sm hover:bg-brass-500/10 transition-colors"
        >
          Retry request
        </button>
      )}
    </div>
  );
}
