import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth";

export default function Protected({ children }) {
  const { user, loading, sessionError } = useAuth();

  if (loading) {
    return (
      <main className="auth-loading" role="status" aria-live="polite">
        <span className="auth-loading__spinner" aria-hidden="true" />
        <p>Checking your session...</p>
      </main>
    );
  }

  if (!user && sessionError) {
    return (
      <main className="auth-loading" role="alert" aria-live="polite">
        <p>{sessionError}</p>
        <button
          type="button"
          className="auth-loading__retry"
          onClick={() => window.location.reload()}
        >
          Try again
        </button>
      </main>
    );
  }

  if (!user) return <Navigate to="/login" />;
  return children;
}
