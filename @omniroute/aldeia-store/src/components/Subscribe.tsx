"use client";

import { useState } from "react";

export default function Subscribe() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "ok" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="mx-auto max-w-2xl px-4 sm:px-6 py-20 text-center">
      <h2 className="text-3xl sm:text-4xl">Receba os drops</h2>
      <p className="mt-3 text-ink/70">
        Avise por e-mail quando uma coleção nova entra no ar.
      </p>
      <form
        onSubmit={onSubmit}
        className="mt-6 flex flex-col sm:flex-row gap-2 max-w-md mx-auto"
      >
        <label className="sr-only" htmlFor="news-email">E-mail</label>
        <input
          id="news-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="voce@email.com"
          className="h-12 flex-1 border border-ink/20 bg-paper px-3 text-sm focus:border-ink outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="h-12 px-6 bg-ink text-paper font-mono uppercase text-sm hover:bg-ink/85 disabled:opacity-50"
        >
          {status === "loading" ? "Enviando…" : "Quero entrar"}
        </button>
      </form>
      {status === "ok" && (
        <p className="mt-3 text-xs text-ink/60">Pronto! Confirme no seu e-mail.</p>
      )}
      {status === "error" && (
        <p className="mt-3 text-xs text-accent">
          Não foi possível inscrever. Tente de novo.
        </p>
      )}
    </section>
  );
}
