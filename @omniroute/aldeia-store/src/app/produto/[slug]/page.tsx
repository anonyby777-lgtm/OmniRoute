import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAllProductSlugs,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";
import { toCard } from "@/types/product";
import ProductGallery from "@/components/ProductGallery";
import ProductInfo from "@/components/ProductInfo";
import ProductGrid from "@/components/ProductGrid";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return { title: "Produto não encontrado" };
  return {
    title: p.name,
    description: p.description,
    openGraph: {
      title: p.name,
      description: p.description,
      images: [{ url: p.image, width: 1200, height: 1200, alt: p.name }],
      type: "website",
    },
    alternates: { canonical: `/produto/${p.slug}` },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [related] = await Promise.all([
    getRelatedProducts(product.slug, product.category),
  ]);

  return (
    <article className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <nav aria-label="breadcrumb" className="text-xs text-ink/50 mb-6">
        <ol className="flex gap-2">
          <li><a href="/" className="hover:underline">Home</a></li>
          <li>/</li>
          <li><a href="/busca" className="hover:underline">Loja</a></li>
          <li>/</li>
          <li className="text-ink">{product.name}</li>
        </ol>
      </nav>

      <div className="grid md:grid-cols-2 gap-10">
        <ProductGallery
          images={product.images ?? [product.image]}
          name={product.name}
        />
        <ProductInfo product={toCard(product)} />
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl sm:text-3xl mb-6">Você também vai curtir</h2>
          <ProductGrid products={related.map(toCard)} />
        </section>
      )}
    </article>
  );
}
