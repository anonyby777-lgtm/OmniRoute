// Tipos compartilhados entre server e client.
// Mantemos um único Product (DB) e derivamos o CardProduct para componentes
// que não precisam do stock/timestamps.

export type ProductCategory = "camiseta" | "calca" | "jaqueta" | "moletom" | "acessorio";

export type ProductSize = "PP" | "P" | "M" | "G" | "GG";

export interface ProductDetails {
  material?: string;
  cuidados?: string[];
  origem?: string;
  [key: string]: unknown;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  priceCents: number;
  compareAtCents: number | null;
  image: string;
  images?: string[];
  sizes: ProductSize[];
  details: ProductDetails;
  badge?: string | null;
  featured?: boolean;
  stock: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Forma enxuta que os componentes recebem.
 * Aceita `null` em campos opcionais para casar com o que o Drizzle pode
 * devolver quando o produto ainda não tem compareAt/badge.
 */
export interface CardProduct {
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  priceCents: number;
  compareAtCents: number | null;
  image: string;
  images?: string[];
  sizes: ProductSize[];
  details: ProductDetails;
  badge: string | null;
  stock?: number;
}

export function toCard(p: Product): CardProduct {
  return {
    slug: p.slug,
    name: p.name,
    category: p.category,
    description: p.description,
    priceCents: p.priceCents,
    compareAtCents: p.compareAtCents,
    image: p.image,
    images: p.images ?? [p.image],
    sizes: p.sizes,
    details: p.details,
    badge: p.badge ?? null,
    stock: p.stock,
  };
}

export const formatBRL = (cents: number): string =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(cents / 100);
