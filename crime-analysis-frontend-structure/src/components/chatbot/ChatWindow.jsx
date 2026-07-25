import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import SuggestedQuestions from "./SuggestedQuestions";
import TypingIndicator from "./TypingIndicator";
import { useChat } from "../../hooks/useChat";
import { FaRobot } from "react-icons/fa";

function ChatWindow() {
  const { messages, typing, send } = useChat();

  return (
    <div className="rounded-2xl h-[82vh] flex flex-col overflow-hidden" style={{ background: "#111B2E", border: "1px solid rgba(201,168,76,0.1)" }}>
      {/* Header */}
      <div className="px-8 py-5 flex items-center gap-4" style={{ borderBottom: "1px solid rgba(201,168,76,0.08)", background: "rgba(14,22,40,0.5)" }}>
        <div className="w-12 h-12 rounded-xl police-badge flex items-center justify-center">
          <FaRobot className="text-[#0C1425] text-xl" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">
            Crime AI Assistant
          </h1>
          <p className="text-xs font-medium" style={{ color: "#8B9BB4" }}>AI Powered Investigation</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-medium" style={{ color: "#22C55E" }}>Online</span>
        </div>
      </div>

      <SuggestedQuestions onSelect={send} />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-8 space-y-5">
        {messages.map((msg, index) => (
          <ChatMessage key={index} sender={msg.sender} text={msg.text} />
        ))}
        {typing && <TypingIndicator />}
      </div>

      <ChatInput onSend={send} />
    </div>
  );
}

export default ChatWindow;
