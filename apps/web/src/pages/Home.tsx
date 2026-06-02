import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { ResourceSummary, ResourceType } from "@infraser/shared";
import { api } from "../api";

const SECTIONS: { type: ResourceType; label: string }[] = [
  { type: "course", label: "Cursuri" },
  { type: "tip", label: "Tips & tricks" },
  { type: "normative", label: "Normative" },
];

export function Home() {
  const [resources, setResources] = useState<ResourceSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .listResources()
      .then(setResources)
      .catch((e: Error) => setError(e.message));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!resources) return <p>Se încarcă…</p>;

  return (
    <>
      <h1>Învață meseria, de la zero la primul proiect</h1>
      <p className="lead">
        Cursuri, trucuri din teren și normative explicate pe înțelesul inginerilor debutanți.
      </p>
      {SECTIONS.map(({ type, label }) => {
        const items = resources.filter((r) => r.type === type);
        if (items.length === 0) return null;
        return (
          <section key={type}>
            <h2>{label}</h2>
            <ul className="cards">
              {items.map((r) => (
                <li key={r.id} className="card">
                  <Link to={`/r/${r.slug}`}>
                    <h3>
                      {r.title} {r.locked && <span className="lock">🔒 Premium</span>}
                    </h3>
                    <p>{r.summary}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
