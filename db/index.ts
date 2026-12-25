import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

export async function getDb() {
  try {
    const { env } = await import("cloudflare:workers");
    if (!env.DB) return null;
    return drizzle(env.DB, { schema });
  } catch {
    return null;
  }
}
