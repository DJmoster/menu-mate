import ChatMessage from "../ChatMessage";

export default function ChatMessageExample() {
  return (
    <div className="p-4 flex flex-col gap-4 max-w-md">
      <ChatMessage
        message={{
          id: "1",
          role: "assistant",
          content: "Welcome! I'm your AI menu assistant. I can help you find the perfect dish based on your preferences. What are you in the mood for today?",
        }}
      />
      <ChatMessage
        message={{
          id: "2",
          role: "user",
          content: "I'm looking for something vegetarian and not too heavy",
        }}
      />
    </div>
  );
}
