import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useAuth } from "../hooks/UseAuth";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(username: string, password: string) {
    await login(username, password);
    navigate("/");
  }

  return (
    <>
      <h1>Connexion</h1>
      <AuthForm
        submitLabel="Se connecter"
        passwordAutoComplete="current-password"
        onSubmit={handleLogin}
      />
      <p>
        Pas encore de compte ? <Link to="/register">S'inscrire</Link>
      </p>
    </>
  );
}