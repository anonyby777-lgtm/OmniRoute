"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";

export default function SearchBar({ initial = "" }: { initial?: string }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [value, setValue] = useState(initial);
  const [pending, startTransition] = useTransition();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(sp.toString());
    if (value.trim()) next.set("q", value.trim());
    else next.delete("q");
    startTransition(() => router.push(`/busca?${next.toString()}`));
  };

  return (
    <form onSubmit={submit} role="search" className="flex gap-2 max-w-xl">
      <label className="sr-only" htmlFor="q">Buscar</label>
      <input
        id="q"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Buscar por nome ou descrição…"
        className="h-11 flex-1 border border-ink/20 bg-paper px-3 text-sm focus:border-ink outline-none"
      />
      <button
        type="submit"
        className="h-11 px-5 bg-ink text-paper font-mono uppercase text-xs hover:bg-ink/85 disabled:opacity-50"
        disabled={pending}
      >
        {pending ? "…" : "Buscar"}
      </button>
    </form>
  );
}
