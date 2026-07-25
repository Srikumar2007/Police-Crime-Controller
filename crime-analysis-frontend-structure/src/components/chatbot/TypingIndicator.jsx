function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl px-5 py-3.5" style={{ background: "rgba(14,22,40,0.8)", border: "1px solid rgba(139,155,180,0.08)" }}>
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: "#C9A84C", animationDelay: "0ms" }} />
          <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: "#C9A84C", animationDelay: "150ms" }} />
          <div className="w-2 h-2 rounded-full animate-bounce" style={{ background: "#C9A84C", animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;
