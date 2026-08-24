import {
  pgTable,
  text,
  varchar,
  integer,
  jsonb,
  boolean,
  timestamp,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

/**
 * Tabela principal de produtos.
 * `stock` representa o estoque total (não por variação). Para um MVP
 * e-commerce simples, mantemos a granularidade de tamanho no front
 * (Product.sizes[]) e travamos a venda se stock === 0.
 */
export const products = pgTable(
  "products",
  {
    id: varchar("id", { length: 36 }).primaryKey(),
    slug: varchar("slug", { length: 120 }).notNull(),
    name: varchar("name", { length: 200 }).notNull(),
    category: varchar("category", { length: 40 }).notNull(),
    description: text("description").notNull(),
    priceCents: integer("price_cents").notNull(),
    compareAtCents: integer("compare_at_cents"),
    image: text("image").notNull(),
    images: jsonb("images").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
    sizes: jsonb("sizes").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
    details: jsonb("details").$type<Record<string, unknown>>()
      .notNull()
      .default(sql`'{}'::jsonb`),
    badge: varchar("badge", { length: 60 }),
    featured: boolean("featured").notNull().default(false),
    stock: integer("stock").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => ({
    slugIdx: uniqueIndex("products_slug_idx").on(t.slug),
    categoryIdx: index("products_category_idx").on(t.category),
    featuredIdx: index("products_featured_idx").on(t.featured),
  }),
);

export type ProductRow = typeof products.$inferSelect;
export type ProductInsert = typeof products.$inferInsert;

/**
 * Pedidos. Mantemos os dados do cliente em JSONB para evitar joins
 * durante a fase MVP — caso a loja escale, vale normalizar.
 */
export const orders = pgTable(
  "orders",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    customerName: varchar("customer_name", { length: 200 }).notNull(),
    customerEmail: varchar("customer_email", { length: 200 }).notNull(),
    address: jsonb("address").$type<Record<string, unknown>>().notNull(),
    payment: varchar("payment", { length: 20 }).notNull(),
    totalCents: integer("total_cents").notNull(),
    status: varchar("status", { length: 20 }).notNull().default("pending"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => ({
    statusIdx: index("orders_status_idx").on(t.status),
    createdIdx: index("orders_created_idx").on(t.createdAt),
  }),
);

export const orderItems = pgTable(
  "order_items",
  {
    id: varchar("id", { length: 64 }).primaryKey(),
    orderId: varchar("order_id", { length: 64 })
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productSlug: varchar("product_slug", { length: 120 }).notNull(),
    size: varchar("size", { length: 8 }).notNull(),
    qty: integer("qty").notNull(),
    priceCents: integer("price_cents").notNull(),
  },
  (t) => ({
    orderIdx: index("order_items_order_idx").on(t.orderId),
  }),
);

export type OrderRow = typeof orders.$inferSelect;
export type OrderItemRow = typeof orderItems.$inferSelect;
