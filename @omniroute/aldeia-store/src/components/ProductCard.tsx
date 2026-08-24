import Image from "next/image";
import Link from "next/link";
import { formatBRL, type CardProduct } from "@/types/product";

interface Props {
  product: CardProduct;
  priority?: boolean;
}

export default function ProductCard({ product, priority = false }: Props) {
  const onSale =
    product.compareAtCents != null && product.compareAtCents > product.priceCents;
  const pct = onSale
    ? Math.round(
        ((product.compareAtCents! - product.priceCents) /
          product.compareAtCents!) *
          100,
      )
    : 0;

  return (
    <Link
      href={`/produto/${product.slug}`}
      className="group block"
      aria-label={`Ver ${product.name}`}
    >
      <div className="relative aspect-[3/4] bg-ink/5 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-ink text-paper text-[10px] font-mono uppercase px-2 py-1">
            {product.badge}
          </span>
        )}
        {onSale && (
          <span className="absolute top-2 right-2 bg-accent text-paper text-[10px] font-mono uppercase px-2 py-1">
            -{pct}%
          </span>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[10px] font-mono uppercase text-ink/50">
            {product.category}
          </p>
          <h3 className="font-body text-sm leading-snug truncate">{product.name}</h3>
        </div>
        <div className="text-right shrink-0">
          {onSale && (
            <p className="text-[11px] line-through text-ink/40">
              {formatBRL(product.compareAtCents!)}
            </p>
          )}
          <p className={["text-sm", onSale ? "text-accent" : "text-ink"].join(" ")}>
            {formatBRL(product.priceCents)}
          </p>
        </div>
      </div>
    </Link>
  );
}
