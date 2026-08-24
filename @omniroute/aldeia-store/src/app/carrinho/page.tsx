"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart, selectCount, selectSubtotalCents, selectShippingCents, selectTotalCents } from "@/store/cart";
import { formatBRL } from "@/types/product";

export default function CartPage() {
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const count = useCart(selectCount);
  const sub = useCart(selectSubtotalCents);
  const ship = useCart(selectShippingCents);
  const total = useCart(selectTotalCents);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-20 text-center">
        <h1 className="text-3xl">Sua sacola está vazia</h1>
        <p className="mt-3 text-ink/60">Que tal conhecer o drop atual?</p>
        <Link
          href="/busca"
          className="mt-6 inline-flex h-12 px-6 items-center bg-ink text-paper font-mono uppercase text-sm"
        >
          Ir para a loja
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <h1 className="text-3xl sm:text-4xl mb-8">
        Sacola <span className="text-ink/40 text-xl">({count})</span>
      </h1>

      <div className="grid lg:grid-cols-[1fr,360px] gap-10">
        <section>
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {items.map((it) => (
              <li key={`${it.slug}-${it.size}`} className="py-4 flex gap-4">
                <div className="relative h-24 w-24 bg-ink/5 overflow-hidden shrink-0">
                  <Image src={it.image} alt={it.name} fill sizes="96px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs uppercase text-ink/50">{it.size}</p>
                  <p className="font-body truncate">{it.name}</p>
                  <p className="text-sm mt-1">{formatBRL(it.priceCents)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button onClick={() => setQty(it.slug, it.size, it.qty - 1)} className="h-8 w-8 border border-ink/20" aria-label="Diminuir">−</button>
                    <span className="font-mono text-sm w-6 text-center">{it.qty}</span>
                    <button onClick={() => setQty(it.slug, it.size, it.qty + 1)} className="h-8 w-8 border border-ink/20" aria-label="Aumentar">+</button>
                    <button
                      onClick={() => remove(it.slug, it.size)}
                      className="ml-4 text-xs underline text-ink/60"
                    >
                      Remover
                    </button>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm">{formatBRL(it.priceCents * it.qty)}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex justify-end">
            <button onClick={clear} className="text-xs underline text-ink/60">
              Esvaziar sacola
            </button>
          </div>
        </section>

        <aside className="border border-ink/10 p-6 h-fit sticky top-20">
          <h2 className="font-mono text-xs uppercase text-ink/60">Resumo</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <Row label="Subtotal" value={formatBRL(sub)} />
            <Row label="Frete" value={ship === 0 ? "Grátis" : formatBRL(ship)} />
            <div className="border-t border-ink/10 pt-2 flex justify-between font-medium">
              <dt>Total</dt>
              <dd>{formatBRL(total)}</dd>
            </div>
          </dl>
          <Link
            href="/checkout"
            className="mt-6 w-full inline-flex h-12 items-center justify-center bg-ink text-paper font-mono uppercase text-sm hover:bg-ink/85"
          >
            Finalizar compra
          </Link>
          <p className="mt-3 text-[11px] text-ink/50 text-center">
            Frete grátis acima de R$199.
          </p>
        </aside>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-ink/60">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
