import { useOutletContext, useParams } from "react-router-dom";
import type { LayoutContext } from "../types/Layout";
import { sendMessage } from "../api/ConversationsApi";
import MessageList from "../components/MessageList";
import PromptForm from "../components/PromptForm";
import { useConversation } from "../hooks/useConversation";
import type { Message } from "../types/api";
import { useAuth } from "../hooks/UseAuth";



export default function ConversationPage() {
  const { id = "" } = useParams();
  const { token } = useAuth();
  const { reloadConversations } = useOutletContext<LayoutContext>();
  const { state, reload, addMessages } = useConversation(id, token);

  async function handleSend(content: string) {
    const reply = await sendMessage(id, content, token);
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content,
    };
    addMessages(id, [userMessage, reply]);
    reloadConversations();
    reload();
  }

  if (state.status === "error") {
    return (
      <div role="alert">
        <p>{state.message}</p>
        <button type="button" onClick={reload}>
          Réessayer
        </button>
      </div>
    );
  }

  if (state.status !== "success") {
    return <p aria-live="polite">Chargement de la conversation…</p>;
  }

  return (
    <div className="conversation">
      <h1>{state.data.title}</h1>
      <MessageList messages={state.data.messages} />
      <PromptForm key={id} onSend={handleSend} />
    </div>
  );
}