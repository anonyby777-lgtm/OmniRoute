"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useCart, selectCount, selectSubtotalCents, selectShippingCents, selectTotalCents } from "@/store/cart";
import { formatBRL } from "@/types/product";

export default function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const items = useCart((s) => s.items);
  const setQty = useCart((s) => s.setQty);
  const remove = useCart((s) => s.remove);
  const count = useCart(selectCount);
  const sub = useCart(selectSubtotalCents);
  const ship = useCart(selectShippingCents);
  const total = useCart(selectTotalCents);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Sacola de compras">
      <div className="absolute inset-0 bg-ink/50" onClick={close} aria-hidden />
      <div
        ref={ref}
        className="absolute right-0 top-0 h-full w-full max-w-md bg-paper shadow-xl flex flex-col"
      >
        <header className="flex items-center justify-between p-4 border-b border-ink/10">
          <h2 className="font-display text-xl">Sacola {count > 0 && <span className="font-mono text-sm">({count})</span>}</h2>
          <button onClick={close} className="h-9 w-9 inline-flex items-center justify-center" aria-label="Fechar sacola">
            ✕
          </button>
        </header>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          {items.length === 0 && (
            <p className="text-sm text-ink/60">
              Sua sacola está vazia. <Link href="/busca" onClick={close} className="underline">Ver produtos</Link>
            </p>
          )}
          {items.map((it) => (
            <article key={`${it.slug}-${it.size}`} className="flex gap-3 border-b border-ink/10 pb-4">
              <div className="relative h-20 w-20 bg-ink/5 overflow-hidden">
                <Image src={it.image} alt={it.name} fill sizes="80px" className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-mono text-xs uppercase truncate">{it.name}</p>
                <p className="text-xs text-ink/60">Tamanho: {it.size}</p>
                <p className="text-sm mt-1">{formatBRL(it.priceCents)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={() => setQty(it.slug, it.size, it.qty - 1)}
                    className="h-7 w-7 border border-ink/20"
                    aria-label="Diminuir quantidade"
                  >−</button>
                  <span className="font-mono text-sm w-6 text-center">{it.qty}</span>
                  <button
                    onClick={() => setQty(it.slug, it.size, it.qty + 1)}
                    className="h-7 w-7 border border-ink/20"
                    aria-label="Aumentar quantidade"
                  >+</button>
                  <button
                    onClick={() => remove(it.slug, it.size)}
                    className="ml-auto text-xs underline text-ink/60"
                  >
                    Remover
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-ink/10 p-4 space-y-1 text-sm">
            <Row label="Subtotal" value={formatBRL(sub)} />
            <Row
              label="Frete"
              value={ship === 0 ? "Grátis" : formatBRL(ship)}
            />
            <Row label="Total" value={formatBRL(total)} bold />
            <Link
              href="/checkout"
              onClick={close}
              className="mt-3 w-full inline-flex items-center justify-center h-12 bg-ink text-paper font-mono uppercase text-sm hover:bg-ink/85"
            >
              Finalizar compra
            </Link>
            <Link
              href="/carrinho"
              onClick={close}
              className="block text-center text-xs underline text-ink/60"
            >
              Ver sacola completa
            </Link>
          </footer>
        )}
      </div>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={["flex justify-between", bold ? "font-medium text-base" : ""].join(" ")}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
