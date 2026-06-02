import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { ResourceDetail as Detail } from "@infraser/shared";
import { ApiError, api } from "../api";
import { useAuth } from "../auth-context";

export function ResourceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const [detail, setDetail] = useState<Detail | null>(null);
  const [locked, setLocked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setDetail(null);
    setLocked(false);
    setError(null);
    api
      .getResource(slug)
      .then(setDetail)
      .catch((e: unknown) => {
        if (e instanceof ApiError && e.status === 403) setLocked(true);
        else setError(e instanceof Error ? e.message : "Eroare");
      });
  }, [slug]);

  if (error) return <p className="error">{error}</p>;

  if (locked) {
    return (
      <div className="paywall">
        <h1>Conținut premium 🔒</h1>
        <p>Acest material face parte din abonamentul Infraser Premium.</p>
        {user ? (
          <Link className="button" to="/account">
            Activează Premium
          </Link>
        ) : (
          <Link className="button" to="/login">
            Autentifică-te pentru a continua
          </Link>
        )}
      </div>
    );
  }

  if (!detail) return <p>Se încarcă…</p>;

  return (
    <article>
      <Link to="/" className="back">
        ← Înapoi
      </Link>
      <h1>{detail.title}</h1>
      <p className="lead">{detail.summary}</p>
      <div className="body">{detail.body}</div>
    </article>
  );
}
