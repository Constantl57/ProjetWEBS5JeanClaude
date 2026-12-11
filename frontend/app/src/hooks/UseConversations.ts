import { useEffect, useState } from "react";
import { getConversations } from "../api/ConversationsApi";
import type { ConversationSummary } from "../types/api";
import type { AsyncState } from "../types/AsyncState";
import { getErrorMessage } from "../utils/getErrorMessage";

export function useConversations(token: string | null) {
  const [state, setState] = useState<AsyncState<ConversationSummary[]>>({
    status: "idle",
  });
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    async function load() {
      if (token === null) {
        setState({ status: "idle" });
        return;
      }
      setState((current) =>
        current.status === "success" ? current : { status: "loading" },
      );
      try {
        const data = await getConversations(token);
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
  }, [token, reloadCount]);

  function reload() {
    setReloadCount((count) => count + 1);
  }

  return { state, reload };
}