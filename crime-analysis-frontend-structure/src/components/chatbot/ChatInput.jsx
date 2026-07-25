import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";

function ChatInput({ onSend }) {
  const [msg, setMsg] = useState("");

  const send = () => {
    if (!msg.trim()) return;
    onSend(msg);
    setMsg("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div className="p-5 flex gap-3" style={{ borderTop: "1px solid rgba(201,168,76,0.08)" }}>
      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask Crime AI..."
        className="flex-1 text-sm py-3 px-4 rounded-xl"
        style={{ background: "#0E1628", border: "1px solid rgba(139,155,180,0.12)" }}
      />
      <button onClick={send} className="btn flex items-center gap-2 text-sm px-5 py-3">
        <FaPaperPlane size={14} />
        Send
      </button>
    </div>
  );
}

export default ChatInput;
