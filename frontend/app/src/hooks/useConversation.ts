import { useEffect, useState } from "react";
import { getConversation } from "../api/ConversationsApi";
import type { Conversation, Message } from "../types/api";
import type { AsyncState } from "../types/AsyncState";
import { getErrorMessage } from "../utils/getErrorMessage";

export function useConversation(id: string, token: string | null) {
  const [state, setState] = useState<AsyncState<Conversation>>({
    status: "loading",
  });
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    async function load() {
      setState((current) =>
        current.status === "success" && current.data.id === id
          ? current
          : { status: "loading" },
        );
      try {
        const data = await getConversation(id, token);
        if (isCurrent) {
          setState({ status: "success", data });
        }
      } catch (error) {
        if (isCurrent) {
          setState({ status: "error", message: getErrorMessage(error) });
        }
      }
    }

    void load();

    return () => {
      isCurrent = false;
    };
  }, [id, token, reloadCount]);

    function reload() {
        setReloadCount((count) => count + 1);
    }

    function addMessages(conversationId: string, newMessages: Message[]) {
    setState((current) => {
      if (current.status !== "success" || current.data.id !== conversationId) {
        return current;
      }
      return {
        status: "success",
        data: {
          ...current.data,
          messages: [...current.data.messages, ...newMessages],
        },
      };
    });
  }

  return { state, reload, addMessages };
}