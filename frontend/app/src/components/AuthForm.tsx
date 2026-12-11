import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { ApiError } from "../api/ApiError";
import type { AsyncState } from "../types/AsyncState";
import { getErrorMessage } from "../utils/getErrorMessage";

type AuthFormProps = {
  submitLabel: string;
  passwordAutoComplete: "current-password" | "new-password";
  onSubmit: (username: string, password: string) => Promise<void>;
};

function getAuthErrorMessage(error: unknown): string {
  if (error instanceof ApiError && error.status === 401) {
    return "Adresse e-mail ou mot de passe incorrect.";
  }
  if (error instanceof ApiError && error.status === 422) {
    return "L'adresse e-mail n'est pas valide.";
  }
  return getErrorMessage(error);
}

export default function AuthForm({
  submitLabel,
  passwordAutoComplete,
  onSubmit,
}: AuthFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [state, setState] = useState<AsyncState<null>>({ status: "idle" });
  const isSubmitting = useRef(false);

  const isLoading = state.status === "loading";
  const isIncomplete = username.trim() === "" || password.trim() === "";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting.current || isIncomplete) {
      return;
    }
    isSubmitting.current = true;
    setState({ status: "loading" });

    try {
      await onSubmit(username.trim(), password);
      setState({ status: "success", data: null });
    } catch (error) {
      setState({ status: "error", message: getAuthErrorMessage(error) });
    } finally {
      setPassword("");
      isSubmitting.current = false;
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <label htmlFor="username">Adresse e-mail</label>
      <input
        id="username"
        type="email"
        autoComplete="email"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        disabled={isLoading}
      />
      <label htmlFor="password">Mot de passe</label>
      <input
        id="password"
        type="password"
        autoComplete={passwordAutoComplete}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        disabled={isLoading}
      />
      {state.status === "error" && <p role="alert">{state.message}</p>}
      <button type="submit" disabled={isLoading || isIncomplete}>
        {isLoading ? "Patientez…" : submitLabel}
      </button>
    </form>
  );
}