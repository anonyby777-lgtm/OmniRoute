import { Suspense } from "react";
import type { Metadata } from "next";
import { getFeaturedProduct, getProducts } from "@/lib/products";
import { toCard } from "@/types/product";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Featured from "@/components/Featured";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import Subscribe from "@/components/Subscribe";
import ProductGrid from "@/components/ProductGrid";

export const revalidate = 60; // ISR

export const metadata: Metadata = {
  title: "Aldeia® — Moda masculina streetwear em Formiga/MG",
};

export default async function Home() {
  const [products, featured] = await Promise.all([
    getProducts({ limit: 8 }),
    getFeaturedProduct(),
  ]);

  return (
    <>
      <Hero />
      <Marquee
        variant="ink"
        items={[
          "Aldeia 037",
          "Moda masculina",
          "Entrega em Formiga/MG",
          "Envio para todo Brasil",
          "Novidades toda semana",
        ]}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24" id="novidades">
        <header className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase text-ink/50">Novidades</p>
            <h2 className="text-3xl sm:text-5xl">Acabou de chegar</h2>
          </div>
          <a href="/busca" className="hidden sm:inline text-sm underline underline-offset-4">
            Ver tudo
          </a>
        </header>
        <Suspense fallback={<p className="text-sm text-ink/60">Carregando…</p>}>
          <ProductGrid products={products.map(toCard)} />
        </Suspense>
      </section>

      {featured && <Featured product={toCard(featured)} />}

      <Story />
      <Testimonials />
      <Subscribe />
    </>
  );
}
