import Image from "next/image";
import Link from "next/link";
import type { CardProduct } from "@/types/product";
import { formatBRL } from "@/types/product";

export default function Featured({ product }: { product: CardProduct }) {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative aspect-square bg-paper/5">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-mono text-xs uppercase text-paper/60">Destaque da semana</p>
          <h2 className="mt-3 text-4xl sm:text-5xl">{product.name}</h2>
          <p className="mt-4 text-paper/80 max-w-prose">{product.description}</p>
          <p className="mt-6 text-2xl">{formatBRL(product.priceCents)}</p>
          <Link
            href={`/produto/${product.slug}`}
            className="mt-8 inline-flex h-12 px-6 items-center bg-accent text-paper font-mono uppercase text-sm hover:bg-accent/90"
          >
            Ver produto
          </Link>
        </div>
      </div>
    </section>
  );
}
