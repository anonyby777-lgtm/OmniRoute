"use client";

import { useState } from "react";
import type { CardProduct, ProductSize } from "@/types/product";
import { formatBRL } from "@/types/product";
import SizeSelector from "@/components/SizeSelector";
import AddToCartButton from "@/components/AddToCartButton";

export default function ProductInfo({ product }: { product: CardProduct }) {
  const [size, setSize] = useState<ProductSize | null>(
    product.sizes[0] ?? null,
  );
  const [qty, setQty] = useState(1);

  const onSale =
    product.compareAtCents != null && product.compareAtCents > product.priceCents;
  const installments = (product.priceCents / 100 / 3).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return (
    <div>
      <p className="font-mono text-xs uppercase text-ink/50">{product.category}</p>
      <h1 className="mt-2 text-3xl sm:text-4xl">{product.name}</h1>

      <div className="mt-4 flex items-baseline gap-3">
        <p className={["text-2xl", onSale ? "text-accent" : "text-ink"].join(" ")}>
          {formatBRL(product.priceCents)}
        </p>
        {onSale && (
          <p className="text-sm line-through text-ink/40">
            {formatBRL(product.compareAtCents!)}
          </p>
        )}
      </div>
      <p className="text-xs text-ink/60 mt-1">
        ou 3x de {installments} sem juros
      </p>

      <p className="mt-6 text-ink/80 leading-relaxed">{product.description}</p>

      <div className="mt-8">
        <div className="flex items-center justify-between mb-2">
          <p className="font-mono text-xs uppercase text-ink/60">Tamanho</p>
          <button className="text-xs underline text-ink/60">Tabela de medidas</button>
        </div>
        <SizeSelector
          sizes={product.sizes}
          value={size}
          onChange={setSize}
        />
        {!size && (
          <p className="mt-2 text-xs text-accent">Selecione um tamanho.</p>
        )}
      </div>

      <div className="mt-6 flex items-center gap-3">
        <p className="font-mono text-xs uppercase text-ink/60">Qtd</p>
        <div className="inline-flex items-center border border-ink/20">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="h-10 w-10"
            aria-label="Diminuir quantidade"
          >−</button>
          <span className="w-8 text-center font-mono text-sm">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            className="h-10 w-10"
            aria-label="Aumentar quantidade"
          >+</button>
        </div>
      </div>

      <div className="mt-6">
        {size ? (
          <AddToCartButton product={product} size={size} qty={qty} />
        ) : (
          <button
            disabled
            className="w-full h-13 bg-ink/40 text-paper font-mono uppercase text-sm cursor-not-allowed"
          >
            Selecione um tamanho
          </button>
        )}
      </div>

      <section className="mt-10 border-t border-ink/10 pt-6">
        <h2 className="font-mono text-xs uppercase text-ink/60">Detalhes</h2>
        <dl className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
          {Object.entries(product.details ?? {}).map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3 border-b border-ink/5 py-1">
              <dt className="text-ink/60 capitalize">{k}</dt>
              <dd className="text-right">{String(v)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ul className="mt-8 grid sm:grid-cols-2 gap-2 text-xs text-ink/60">
        <li>🚚 Frete grátis acima de R$199</li>
        <li>🔁 Troca grátis em 7 dias</li>
        <li>📦 Envio para todo Brasil</li>
        <li>🛠 Feito em Formiga/MG</li>
      </ul>
    </div>
  );
}
