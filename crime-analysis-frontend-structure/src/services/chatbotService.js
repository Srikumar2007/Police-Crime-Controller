import api from "./api";

export async function sendMessage(message) {
  try {
    const res = await api.post("/api/chat/send", { message });
    return res.data;
  } catch {
    return { reply: "AI service is not available right now. Please try again later." };
  }
}
