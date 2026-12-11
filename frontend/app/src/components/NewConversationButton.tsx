import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createConversation } from "../api/ConversationsApi";
import type { AsyncState } from "../types/AsyncState";
import { getErrorMessage } from "../utils/getErrorMessage";
import { useAuth } from "../hooks/UseAuth";

type NewConversationButtonProps = {onCreated: () => void;};

export default function NewConversationButton({onCreated,}: NewConversationButtonProps) {
  const navigate = useNavigate();
  const isCreating = useRef(false);
  const [state, setState] = useState<AsyncState<null>>({ status: "idle" });
  const { token } = useAuth();

  async function handleClick() {
    if (isCreating.current) {
      return;
    }
    isCreating.current = true;
    setState({ status: "loading" });

    try {
      const conversation = await createConversation(token);
      setState({ status: "success", data: null });
      onCreated();
      navigate(`/chat/${conversation.id}`);
    } catch (error) {
      setState({ status: "error", message: getErrorMessage(error) });
    } finally {
      isCreating.current = false;
    }
  }

  const isLoading = state.status === "loading";

  return (
    <>
      <button type="button" onClick={handleClick} disabled={isLoading}>
        {isLoading ? "Création…" : "Nouvelle conversation"}
      </button>
      {state.status === "error" && <p role="alert">{state.message}</p>}
    </>
  );
}