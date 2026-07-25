const questions = [
  "Show robbery cases",
  "Cyber crime statistics",
  "Wanted criminals",
  "Crime hotspots",
  "Predict future trends",
  "Monthly report",
];

function SuggestedQuestions({ onSelect }) {
  return (
    <div className="px-6 py-3 flex flex-wrap gap-2" style={{ borderBottom: "1px solid rgba(201,168,76,0.06)" }}>
      {questions.map((q, index) => (
        <button
          key={index}
          onClick={() => onSelect(q)}
          className="px-4 py-2 rounded-full text-xs font-medium transition"
          style={{ background: "rgba(201,168,76,0.06)", color: "#C9A84C", border: "1px solid rgba(201,168,76,0.12)" }}
        >
          {q}
        </button>
      ))}
    </div>
  );
}

export default SuggestedQuestions;
