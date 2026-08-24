"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import type { ProductCategory } from "@/types/product";

const categories: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "Tudo" },
  { value: "camiseta", label: "Camisetas" },
  { value: "calca", label: "Calças" },
  { value: "jaqueta", label: "Jaquetas" },
  { value: "moletom", label: "Moletons" },
  { value: "acessorio", label: "Acessórios" },
];

const sorts = [
  { value: "new", label: "Novidades" },
  { value: "price-asc", label: "Menor preço" },
  { value: "price-desc", label: "Maior preço" },
];

export default function FiltersBar({
  total,
}: {
  total: number;
}) {
  const router = useRouter();
  const sp = useSearchParams();
  const [pending, startTransition] = useTransition();

  const active = (sp.get("cat") as ProductCategory | null) ?? "all";
  const sort = sp.get("sort") ?? "new";
  const q = sp.get("q") ?? "";

  const update = (mut: (params: URLSearchParams) => void) => {
    const next = new URLSearchParams(sp.toString());
    mut(next);
    startTransition(() => router.push(`/busca?${next.toString()}`));
  };

  return (
    <div className="flex flex-col gap-3 mb-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const selected = active === c.value;
          return (
            <button
              key={c.value}
              onClick={() =>
                update((p) => {
                  if (c.value === "all") p.delete("cat");
                  else p.set("cat", c.value);
                })
              }
              className={[
                "h-9 px-4 text-xs font-mono uppercase border",
                selected
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/20 text-ink hover:border-ink",
              ].join(" ")}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 text-sm">
        <p className="text-ink/60">
          {pending ? "Atualizando…" : `${total} ${total === 1 ? "produto" : "produtos"}`}
        </p>
        <label className="flex items-center gap-2">
          <span className="text-xs font-mono uppercase text-ink/60">Ordenar</span>
          <select
            value={sort}
            onChange={(e) => update((p) => p.set("sort", e.target.value))}
            className="h-9 border border-ink/20 bg-paper px-2 text-sm"
          >
            {sorts.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {q && (
        <p className="text-xs text-ink/60">
          Resultados para <strong className="text-ink">“{q}”</strong>
        </p>
      )}
    </div>
  );
}
