import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

let db: ReturnType<typeof createDb> | undefined;

function createDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and fill it in.",
    );
  }
  // Supabase pools connections via Supavisor; keep the client-side pool small.
  const client = postgres(url, { prepare: false, max: 5 });
  return drizzle(client, { schema });
}

/** Lazily-initialised Drizzle client. Server-side only — never import from a client component. */
export function getDb() {
  db ??= createDb();
  return db;
}
