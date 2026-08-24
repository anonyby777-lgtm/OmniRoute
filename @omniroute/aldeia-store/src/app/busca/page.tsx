import { Suspense } from "react";
import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import { toCard, type ProductCategory } from "@/types/product";
import ProductGrid from "@/components/ProductGrid";
import FiltersBar from "@/components/FiltersBar";
import SearchBar from "@/components/SearchBar";

export const metadata: Metadata = {
  title: "Loja",
  description: "Todas as peças da Aldeia 037.",
};

const SORTS = ["new", "price-asc", "price-desc"] as const;
type Sort = (typeof SORTS)[number];

interface SP {
  cat?: string;
  q?: string;
  sort?: string;
}

export default async function BuscaPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  const category = isCategory(sp.cat) ? sp.cat : undefined;
  const q = (sp.q ?? "").trim();
  const sort: Sort = isSort(sp.sort) ? sp.sort : "new";

  const products = await getProducts({ category, search: q, limit: 48 });
  const sorted = sortProducts(products, sort);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <header className="mb-8 flex flex-col gap-4">
        <h1 className="text-3xl sm:text-4xl">Loja</h1>
        <Suspense>
          <SearchBar initial={q} />
        </Suspense>
      </header>

      <FiltersBar total={sorted.length} />

      <ProductGrid products={sorted.map(toCard)} />
    </div>
  );
}

function isCategory(v: unknown): v is ProductCategory {
  return (
    v === "camiseta" ||
    v === "calca" ||
    v === "jaqueta" ||
    v === "moletom" ||
    v === "acessorio"
  );
}
function isSort(v: unknown): v is Sort {
  return v === "new" || v === "price-asc" || v === "price-desc";
}

function sortProducts<T extends { priceCents: number; createdAt: Date }>(
  arr: T[],
  sort: Sort,
): T[] {
  const copy = [...arr];
  if (sort === "price-asc") copy.sort((a, b) => a.priceCents - b.priceCents);
  else if (sort === "price-desc") copy.sort((a, b) => b.priceCents - a.priceCents);
  else
    copy.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  return copy;
}
