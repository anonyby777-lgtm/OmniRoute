import { NextRequest } from "next/server";
import { db, schema } from "@/db";
import { revalidateTag } from "next/cache";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface OrderItem {
  slug: string;
  size: string;
  qty: number;
  priceCents: number;
  name: string;
}

interface OrderBody {
  items: OrderItem[];
  address: {
    name: string;
    cep: string;
    street: string;
    number?: string;
    city: string;
    state: string;
    phone: string;
  };
  payment: "pix" | "card" | "boleto";
  total: number;
}

export async function POST(req: NextRequest) {
  let body: OrderBody;
  try {
    body = (await req.json()) as OrderBody;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body?.items?.length) {
    return Response.json({ error: "Empty cart" }, { status: 400 });
  }
  if (!body.address?.name || !body.address.cep) {
    return Response.json({ error: "Missing address" }, { status: 400 });
  }

  const orderId = `ord_${cryptoRandom()}`;

  await db.transaction(async (tx) => {
    await tx.insert(schema.orders).values({
      id: orderId,
      customerName: body.address.name,
      customerEmail: "cliente@local", // viria do checkout autenticado
      address: body.address as unknown as Record<string, unknown>,
      payment: body.payment,
      totalCents: body.total,
      status: "pending",
    });
    if (body.items.length > 0) {
      await tx.insert(schema.orderItems).values(
        body.items.map((it) => ({
          orderId,
          productSlug: it.slug,
          size: it.size,
          qty: it.qty,
          priceCents: it.priceCents,
        })),
      );
    }
  });

  revalidateTag("products");

  return Response.json({ orderId }, { status: 201 });
}

function cryptoRandom(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
