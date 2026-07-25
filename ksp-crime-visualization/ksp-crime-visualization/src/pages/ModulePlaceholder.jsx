/**
 * ModulePlaceholder
 * The hackathon build is split across 5 roles. This visualization module
 * owns the Dashboard route; the routes below (Chatbot, Criminal Profile,
 * Crime Details, full Crime Map page) are built by the AI Chatbot,
 * Backend, and Frontend leads. This placeholder keeps navigation whole
 * for the demo without faking any of their screens or data.
 */
export default function ModulePlaceholder({ title, owner }) {
  return (
    <div className="p-6 max-w-[1600px] mx-auto">
      <div className="case-panel p-8 pt-10 text-center">
        <span className="case-tab">Pending Integration</span>
        <h2 className="font-display text-xl text-paper-100 mb-2">{title}</h2>
        <p className="text-sm text-mute-400 max-w-md mx-auto">
          This screen is owned by the <span className="text-brass-400">{owner}</span> on
          our team and will be wired in during integration. The visualization
          module (this console) only renders data once their APIs are live.
        </p>
      </div>
    </div>
  );
}
