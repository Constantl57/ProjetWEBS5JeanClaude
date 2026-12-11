import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/AuthApi";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../hooks/UseAuth";

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleRegister(username: string, password: string) {
    await register({ username, password });
    await login(username, password);
    navigate("/");
  }

  return (
    <>
      <h1>Inscription</h1>
      <AuthForm
        submitLabel="Créer mon compte"
        passwordAutoComplete="new-password"
        onSubmit={handleRegister}
      />
      <p>
        Déjà un compte ? <Link to="/login">Se connecter</Link>
      </p>
    </>
  );
}