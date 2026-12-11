import { Link, Outlet, useNavigate } from "react-router-dom";
import ConversationList from "../components/ConversationList";
import NewConversationButton from "../components/NewConversationButton";
import { useAuth } from "../hooks/UseAuth";
import { useConversations } from "../hooks/UseConversations";
import type { LayoutContext } from "../types/Layout";

export default function AppLayout() {
  const { token, isSessionExpired, logout } = useAuth();
  const { state, reload } = useConversations(token);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  const context: LayoutContext = { reloadConversations: reload };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <Link to="/" className="brand">
        <img src="/android-chrome-192x192.png" alt="" width="40" height="40" />Jean-Claude</Link>
        <NewConversationButton onCreated={reload} />
        <ConversationList state={state} onRetry={reload} />
        <div className="account">
          {token ? (
            <button type="button" onClick={handleLogout}>
              Se déconnecter
            </button>
          ) : (
            <>
              <Link to="/login">Se connecter</Link>
              <Link to="/register">S'inscrire</Link>
            </>
          )}
        </div>
      </aside>
      <main className="main">
        {isSessionExpired && (
          <p role="alert">
            Votre session a expiré. <Link to="/login">Se reconnecter</Link>
          </p>
        )}
        <Outlet context={context} />
      </main>
    </div>
  );
}