import type { Message } from "../types/api";

type MessageListProps = {
  messages: Message[];
};

export default function MessageList({ messages }: MessageListProps) {
  if (messages.length === 0) {
    return <p>Aucun message pour le moment.</p>;
  }

  return (
    <ul className="message-list">
      {messages.map((message) => (
        <li key={message.id} className={`message message-${message.role}`}>
          <strong>{message.role === "user" ? "Vous" : "Eliza"}</strong>
          <p>{message.content}</p>
        </li>
      ))}
    </ul>
  );
}