function ChatMessage({ sender, text }) {
  const isUser = sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className="max-w-xl px-5 py-3.5 rounded-2xl whitespace-pre-line text-sm"
        style={{
          background: isUser ? "linear-gradient(135deg, #C9A84C, #A88B3A)" : "rgba(14,22,40,0.8)",
          color: isUser ? "#0C1425" : "#C8D4E6",
          border: isUser ? "none" : "1px solid rgba(139,155,180,0.08)",
        }}
      >
        {text}
      </div>
    </div>
  );
}

export default ChatMessage;
