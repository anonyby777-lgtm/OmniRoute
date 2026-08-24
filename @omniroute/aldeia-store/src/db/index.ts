import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/**
 * Singleton do cliente Postgres.
 * Em dev (Next.js HMR) evitamos reconectar a cada reload guardando
 * a instância em `globalThis`.
 */
declare global {
  // eslint-disable-next-line no-var
  var __pg__: ReturnType<typeof postgres> | undefined;
}

const connectionString =
  process.env.DATABASE_URL ??
  "postgresql://postgres:postgres@localhost:5432/aldeia";

const client =
  globalThis.__pg__ ??
  postgres(connectionString, {
    max: 10,
    idle_timeout: 20,
    prepare: false,
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.__pg__ = client;
}

export const db = drizzle(client, { schema });
export { schema };
