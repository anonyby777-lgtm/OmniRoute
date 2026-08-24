import ProductCard from "@/components/ProductCard";
import type { CardProduct } from "@/types/product";

interface Props {
  products: CardProduct[];
  emptyText?: string;
}

export default function ProductGrid({ products, emptyText }: Props) {
  if (products.length === 0) {
    return (
      <p className="text-sm text-ink/60 py-12 text-center">
        {emptyText ?? "Nenhum produto encontrado."}
      </p>
    );
  }
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
      {products.map((p, i) => (
        <li key={p.slug}>
          <ProductCard product={p} priority={i < 4} />
        </li>
      ))}
    </ul>
  );
}
