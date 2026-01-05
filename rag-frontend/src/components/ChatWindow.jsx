import MessageBubble from "./MessageBubble";
import Loading from "./Loading";

const ChatWindow = ({ messages, loading }) => {
  return (
    <div className="bg-gray-900 rounded p-4 mb-4 h-[400px] overflow-y-auto">
      {messages.map((msg, idx) => (
        <MessageBubble key={idx} message={msg} />
      ))}

      {loading && <Loading text="AI is thinking..." />}
    </div>
  );
};

export default ChatWindow;
