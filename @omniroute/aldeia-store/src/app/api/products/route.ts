import { NextRequest } from "next/server";
import { getProducts } from "@/lib/products";
import { toCard, type ProductCategory } from "@/types/product";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const validCategories: ProductCategory[] = [
  "camiseta",
  "calca",
  "jaqueta",
  "moletom",
  "acessorio",
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const cat = searchParams.get("cat");
  const q = searchParams.get("q") ?? undefined;
  const limit = clamp(Number(searchParams.get("limit") ?? 24), 1, 60);

  const category = validCategories.includes(cat as ProductCategory)
    ? (cat as ProductCategory)
    : undefined;

  const products = await getProducts({ category, search: q, limit });
  return Response.json({
    products: products.map(toCard),
    count: products.length,
  });
}

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, Number.isFinite(n) ? n : lo));
}
