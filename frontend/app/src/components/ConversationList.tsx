import { NavLink } from "react-router-dom";
import type { ConversationSummary } from "../types/api";
import type { AsyncState } from "../types/AsyncState";

type ConversationListProps = {
  state: AsyncState<ConversationSummary[]>;
  onRetry: () => void;
};

export default function ConversationList({
  state,
  onRetry,
}: ConversationListProps) {
  if (state.status === "idle") {
    return <p>Connectez-vous pour retrouver vos conversations.</p>;
  }

  if (state.status === "loading") {
    return <p aria-live="polite">Chargement des conversations…</p>;
  }

  if (state.status === "error") {
    return (
      <div role="alert">
        <p>{state.message}</p>
        <button type="button" onClick={onRetry}>
          Réessayer
        </button>
      </div>
    );
  }

  if (state.data.length === 0) {
    return <p>Aucune conversation pour le moment.</p>;
  }

  return (
    <nav className="conversation-nav" aria-label="Conversations">
      <ul className="conversation-list">
        {state.data.map((conversation) => (
          <li key={conversation.id}>
            <NavLink to={`/chat/${conversation.id}`}>
              {conversation.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}