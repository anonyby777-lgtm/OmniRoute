"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart, selectCount } from "@/store/cart";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/busca", label: "Loja" },
  { href: "/carrinho", label: "Carrinho" },
];

export default function Navbar() {
  const pathname = usePathname();
  const count = useCart(selectCount);
  const open = useCart((s) => s.open);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-40 transition-colors",
        scrolled
          ? "bg-paper/85 backdrop-blur border-b border-ink/10"
          : "bg-paper/0",
      ].join(" ")}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-tight">
          Aldeia<span className="text-accent">®</span>
        </Link>
        <ul className="hidden sm:flex gap-6 text-sm font-mono uppercase">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={[
                    "hover:text-accent transition-colors",
                    active ? "text-accent" : "text-ink",
                  ].join(" ")}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <button
          onClick={open}
          className="relative h-10 px-3 inline-flex items-center gap-2 border border-ink/20 hover:border-ink"
          aria-label={`Abrir sacola (${count} ${count === 1 ? "item" : "itens"})`}
        >
          <span aria-hidden>🛍</span>
          <span className="font-mono text-xs uppercase">Sacola</span>
          {count > 0 && (
            <span className="absolute -top-2 -right-2 h-5 min-w-[1.25rem] px-1 rounded-full bg-ink text-paper text-[10px] font-mono inline-flex items-center justify-center">
              {count}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
