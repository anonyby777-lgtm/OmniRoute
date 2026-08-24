import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="font-mono text-xs uppercase text-ink/50">Aldeia 037 · Drop 03</p>
          <h1 className="mt-3 text-5xl sm:text-7xl leading-[0.95]">
            Vista a sua <span className="text-accent">tribo</span>.
          </h1>
          <p className="mt-5 max-w-prose text-ink/70">
            Streetwear autoral, feito em Formiga/MG. Tecidos selecionados,
            produção em pequenos lotes e identidade Aldeia.
          </p>
          <div className="mt-8 flex gap-3">
            <Link
              href="/busca"
              className="h-12 px-6 inline-flex items-center bg-ink text-paper font-mono uppercase text-sm hover:bg-ink/85"
            >
              Comprar agora
            </Link>
            <Link
              href="#novidades"
              className="h-12 px-6 inline-flex items-center border border-ink/20 font-mono uppercase text-sm hover:border-ink"
            >
              Ver drop
            </Link>
          </div>
        </div>
        <div className="relative aspect-[4/5] bg-ink/5">
          <Image
            src="/hero.jpg"
            alt="Modelo vestindo coleção Aldeia 037"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
