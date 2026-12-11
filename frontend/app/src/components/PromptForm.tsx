import { useRef, useState } from "react";
import type { FormEvent } from "react";
import type { AsyncState } from "../types/AsyncState";
import { getErrorMessage } from "../utils/getErrorMessage";

type PromptFormProps = {
  onSend: (content: string) => Promise<void>;
};

export default function PromptForm({ onSend }: PromptFormProps) {
  const [content, setContent] = useState("");
  const [state, setState] = useState<AsyncState<null>>({ status: "idle" });
  const isSending = useRef(false);

  const isLoading = state.status === "loading";
  const isEmpty = content.trim() === "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending.current || isEmpty) {
      return;
    }
    isSending.current = true;
    setState({ status: "loading" });

    try {
      await onSend(content.trim());
      setContent("");
      setState({ status: "success", data: null });
    } catch (error) {
      setState({ status: "error", message: getErrorMessage(error) });
    } finally {
      isSending.current = false;
    }
  }

  return (
    <form className="prompt-form" onSubmit={handleSubmit}>
      {state.status === "error" && <p role="alert">{state.message}</p>}
      <label htmlFor="prompt">Votre message (en anglais)</label>
      <div className="prompt-row">
        <input
          id="prompt"
          type="text"
          autoComplete="off"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading || isEmpty}>
          {isLoading ? "Envoi…" : "Envoyer"}
        </button>
      </div>
    </form>
  );
}