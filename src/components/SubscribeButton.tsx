"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function SubscribeButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function subscribe() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/subscription/checkout", { method: "POST" });
      if (!res.ok) throw new Error("Nu am putut activa abonamentul.");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Eroare");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        onClick={subscribe}
        disabled={busy}
        className="rounded-md bg-sky-500 px-4 py-2 font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60"
      >
        {busy ? "Se procesează…" : "Activează Premium"}
      </button>
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
      <p className="mt-2 text-xs text-slate-500">
        * Checkout de demonstrație. Integrarea reală (Stripe) este punctul următor.
      </p>
    </div>
  );
}
