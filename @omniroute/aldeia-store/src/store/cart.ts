"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CardProduct, ProductSize } from "@/types/product";

export interface CartItem {
  slug: string;
  name: string;
  image: string;
  priceCents: number;
  size: ProductSize;
  qty: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  add: (p: CardProduct, size: ProductSize, qty?: number) => void;
  remove: (slug: string, size: ProductSize) => void;
  setQty: (slug: string, size: ProductSize, qty: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      add: (p, size, qty = 1) => {
        const items = [...get().items];
        const idx = items.findIndex((i) => i.slug === p.slug && i.size === size);
        if (idx >= 0) {
          items[idx] = { ...items[idx], qty: items[idx].qty + qty };
        } else {
          items.push({
            slug: p.slug,
            name: p.name,
            image: p.image,
            priceCents: p.priceCents,
            size,
            qty,
          });
        }
        set({ items, isOpen: true });
      },

      remove: (slug, size) =>
        set({
          items: get().items.filter(
            (i) => !(i.slug === slug && i.size === size),
          ),
        }),

      setQty: (slug, size, qty) => {
        if (qty <= 0) {
          get().remove(slug, size);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.slug === slug && i.size === size ? { ...i, qty } : i,
          ),
        });
      },

      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set({ isOpen: !get().isOpen }),
    }),
    {
      name: "aldeia-cart-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }), // NÃO persistir `isOpen`
    },
  ),
);

/** Selectors / helpers prontos para uso em componentes. */
export const selectCount = (s: CartState) =>
  s.items.reduce((n, i) => n + i.qty, 0);

export const selectSubtotalCents = (s: CartState) =>
  s.items.reduce((sum, i) => sum + i.priceCents * i.qty, 0);

export const selectShippingCents = (s: CartState): number => {
  const sub = selectSubtotalCents(s);
  if (sub === 0) return 0;
  if (sub >= 19900) return 0; // frete grátis acima de R$199
  return 2490; // R$24,90
};

export const selectTotalCents = (s: CartState) =>
  selectSubtotalCents(s) + selectShippingCents(s);
