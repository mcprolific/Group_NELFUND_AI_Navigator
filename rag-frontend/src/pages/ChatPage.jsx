import { useState } from "react";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import { sendMessage } from "../services/api";

const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (text) => {
    setLoading(true);

    const userMessage = { role: "user", text };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await sendMessage(text);

      const aiMessage = {
        role: "assistant",
        text: response.text,
        sources: response.sources,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Sorry, the server is unavailable. Please try again later.",
          sources: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <ChatWindow messages={messages} loading={loading} />
      <ChatInput onSend={handleSend} />
    </div>
  );
};

export default ChatPage;
