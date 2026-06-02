import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../auth-context";

export function Account() {
  const { user, loading, refresh } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (loading) return <p>Se încarcă…</p>;
  if (!user)
    return (
      <p>
        Trebuie să fii autentificat. <Link to="/login">Autentificare</Link>
      </p>
    );

  async function subscribe() {
    setBusy(true);
    setError(null);
    try {
      await api.subscribe();
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Eroare");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="account">
      <h1>Contul meu</h1>
      <p>{user.email}</p>
      {user.isPremium ? (
        <p className="badge">Abonament Premium activ ★ — ai acces la tot conținutul.</p>
      ) : (
        <>
          <p>Deblochează toate cursurile, trucurile și normativele premium.</p>
          {error && <p className="error">{error}</p>}
          <button onClick={subscribe} disabled={busy}>
            {busy ? "Se procesează…" : "Activează Premium"}
          </button>
          <p className="note">
            * Checkout de demonstrație. Integrarea reală (Stripe) este punctul următor.
          </p>
        </>
      )}
    </div>
  );
}
