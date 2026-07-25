import { useState, useCallback } from "react";
import { sendMessage } from "../services/chatbotService";

export function useChat() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello Inspector 👋\nI'm Crime AI. Ask anything about crimes, criminals or investigation.",
    },
  ]);
  const [typing, setTyping] = useState(false);

  const send = useCallback(async (text) => {
    if (!text.trim()) return;

    const userMsg = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    try {
      const data = await sendMessage(text);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Sorry, I'm having trouble connecting. Please try again.",
        },
      ]);
    } finally {
      setTyping(false);
    }
  }, []);

  return { messages, typing, send };
}
