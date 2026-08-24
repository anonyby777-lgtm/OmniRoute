import { db, schema } from "../src/db";

const items = [
  {
    slug: "camiseta-tribo-037-preta",
    name: "Camiseta Tribo 037 Preta",
    category: "camiseta",
    description:
      "Camiseta em algodão peruano 200g com estampa serigráfica. Caimento boxy, gola ribana.",
    priceCents: 12990,
    compareAtCents: 15990,
    image: "/products/tribo-037-preta-1.jpg",
    images: ["/products/tribo-037-preta-1.jpg", "/products/tribo-037-preta-2.jpg"],
    sizes: ["P", "M", "G", "GG"],
    details: { material: "Algodão 200g", origem: "Formiga/MG" },
    badge: "Novo",
    featured: true,
    stock: 50,
  },
  {
    slug: "calca-cargo-aldeia-bege",
    name: "Calça Cargo Aldeia Bege",
    category: "calca",
    description:
      "Calça cargo em sarja pesada, modelagem oversized, 6 bolsos. Cordão na cintura.",
    priceCents: 24990,
    compareAtCents: null,
    image: "/products/cargo-bege-1.jpg",
    images: ["/products/cargo-bege-1.jpg"],
    sizes: ["P", "M", "G", "GG"],
    details: { material: "Sarja 100% algodão" },
    badge: null,
    featured: false,
    stock: 30,
  },
  {
    slug: "jaqueta-shell-037",
    name: "Jaqueta Shell 037",
    category: "jaqueta",
    description:
      "Jaqueta corta-vento com capuz, fechamento por zíper duplo e bolso interno.",
    priceCents: 39990,
    compareAtCents: 49990,
    image: "/products/shell-037-1.jpg",
    images: ["/products/shell-037-1.jpg"],
    sizes: ["M", "G", "GG"],
    details: { material: "Nylon reciclado" },
    badge: "Últimas unidades",
    featured: false,
    stock: 8,
  },
];

async function main() {
  for (const it of items) {
    await db
      .insert(schema.products)
      .values({
        id: crypto.randomUUID(),
        ...it,
        details: it.details as Record<string, unknown>,
        images: it.images,
        sizes: it.sizes,
      })
      .onConflictDoNothing();
  }
  console.log(`✓ ${items.length} produtos inseridos`);
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
