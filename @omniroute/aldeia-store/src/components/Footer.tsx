import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 mt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 grid gap-8 sm:grid-cols-3 text-sm">
        <div>
          <p className="font-display text-2xl">
            Aldeia<span className="text-accent">®</span>
          </p>
          <p className="mt-2 text-ink/60">Moda masculina streetwear — Formiga/MG</p>
        </div>
        <nav aria-label="Loja">
          <p className="font-mono text-xs uppercase text-ink/50">Loja</p>
          <ul className="mt-2 space-y-1">
            <li><Link href="/busca?cat=camiseta">Camisetas</Link></li>
            <li><Link href="/busca?cat=calca">Calças</Link></li>
            <li><Link href="/busca?cat=jaqueta">Jaquetas</Link></li>
          </ul>
        </nav>
        <nav aria-label="Atendimento">
          <p className="font-mono text-xs uppercase text-ink/50">Atendimento</p>
          <ul className="mt-2 space-y-1">
            <li>Seg–Sex · 9h–18h</li>
            <li>contato@aldeia037.com.br</li>
            <li>Formiga · MG</li>
          </ul>
        </nav>
      </div>
      <p className="text-center text-xs text-ink/40 py-4 border-t border-ink/10">
        © {new Date().getFullYear()} Aldeia 037 · Todos os direitos reservados.
      </p>
    </footer>
  );
}
