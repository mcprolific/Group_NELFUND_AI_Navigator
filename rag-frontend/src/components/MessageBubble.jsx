import SourceCitation from "./SourceCitation";

const MessageBubble = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div className={`mb-4 ${isUser ? "text-right" : "text-left"}`}>
      <div
        className={`inline-block px-4 py-2 rounded max-w-[80%] break-words ${
          isUser ? "bg-yellow-400 text-gray-900" : "bg-gray-800 text-gray-200"
        }`}
      >
        {message.text}
      </div>

      {!isUser && message.sources && message.sources.length > 0 && (
        <SourceCitation sources={message.sources} />
      )}
    </div>
  );
};

export default MessageBubble;
