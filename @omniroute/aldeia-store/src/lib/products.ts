import "server-only";
import { and, asc, desc, eq, ilike, ne, notInArray, or } from "drizzle-orm";
import { unstable_cache as nextCache } from "next/cache";
import { db, schema } from "@/db";
import type { Product, ProductCategory } from "@/types/product";

export interface ListProductsOptions {
  category?: ProductCategory;
  search?: string;
  featured?: boolean;
  limit?: number;
  offset?: number;
  /** Slugs a serem excluídos (ex: já exibidos no Featured). */
  excludeSlugs?: string[];
}

/**
 * Lista produtos com filtros opcionais. Cacheada no Next.js Data Cache
 * para a homepage renderizar rápido.
 */
export const getProducts = nextCache(
  async (opts: ListProductsOptions = {}): Promise<Product[]> => {
    const {
      category,
      search,
      featured,
      limit = 24,
      offset = 0,
      excludeSlugs,
    } = opts;

    const whereClauses = [];
    if (category) whereClauses.push(eq(schema.products.category, category));
    if (typeof featured === "boolean")
      whereClauses.push(eq(schema.products.featured, featured));
    if (search) {
      const needle = `%${search.trim()}%`;
      whereClauses.push(
        or(
          ilike(schema.products.name, needle),
          ilike(schema.products.description, needle),
        )!,
      );
    }
    if (excludeSlugs && excludeSlugs.length > 0) {
      whereClauses.push(notInArray(schema.products.slug, excludeSlugs));
    }

    const rows = await db
      .select()
      .from(schema.products)
      .where(whereClauses.length ? and(...whereClauses) : undefined)
      .orderBy(desc(schema.products.createdAt), asc(schema.products.name))
      .limit(limit)
      .offset(offset);

    return rows.map((r) => ({
      ...r,
      images: (r.images as string[] | null) ?? [r.image],
      sizes: (r.sizes as Product["sizes"] | null) ?? [],
      details: (r.details as Product["details"]) ?? {},
    })) as Product[];
  },
  ["products:list"],
  { revalidate: 60, tags: ["products"] },
);

export const getFeaturedProduct = nextCache(
  async (): Promise<Product | null> => {
    const rows = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.featured, true))
      .orderBy(desc(schema.products.updatedAt))
      .limit(1);
    if (rows.length === 0) {
      // Fallback: pega o mais recente com badge "Destaque" ou maior estoque.
      const fallback = await db
        .select()
        .from(schema.products)
        .orderBy(desc(schema.products.createdAt))
        .limit(1);
      const r = fallback[0];
      if (!r) return null;
      return {
        ...r,
        images: (r.images as string[] | null) ?? [r.image],
        sizes: (r.sizes as Product["sizes"] | null) ?? [],
        details: (r.details as Product["details"]) ?? {},
      } as Product;
    }
    const r = rows[0];
    return {
      ...r,
      images: (r.images as string[] | null) ?? [r.image],
      sizes: (r.sizes as Product["sizes"] | null) ?? [],
      details: (r.details as Product["details"]) ?? {},
    } as Product;
  },
  ["products:featured"],
  { revalidate: 60, tags: ["products", "products:featured"] },
);

export const getProductBySlug = nextCache(
  async (slug: string): Promise<Product | null> => {
    const rows = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.slug, slug))
      .limit(1);
    const r = rows[0];
    if (!r) return null;
    return {
      ...r,
      images: (r.images as string[] | null) ?? [r.image],
      sizes: (r.sizes as Product["sizes"] | null) ?? [],
      details: (r.details as Product["details"]) ?? {},
    } as Product;
  },
  ["products:by-slug"],
  { revalidate: 60, tags: ["products"] },
);

export const getRelatedProducts = nextCache(
  async (slug: string, category: ProductCategory): Promise<Product[]> => {
    const rows = await db
      .select()
      .from(schema.products)
      .where(
        and(
          eq(schema.products.category, category),
          ne(schema.products.slug, slug),
        ),
      )
      .orderBy(desc(schema.products.createdAt))
      .limit(4);
    return rows.map((r) => ({
      ...r,
      images: (r.images as string[] | null) ?? [r.image],
      sizes: (r.sizes as Product["sizes"] | null) ?? [],
      details: (r.details as Product["details"]) ?? {},
    })) as Product[];
  },
  ["products:related"],
  { revalidate: 60, tags: ["products"] },
);

/** Listagem de slugs para `generateStaticParams`. */
export async function getAllProductSlugs(): Promise<string[]> {
  const rows = await db
    .select({ slug: schema.products.slug })
    .from(schema.products);
  return rows.map((r) => r.slug);
}
