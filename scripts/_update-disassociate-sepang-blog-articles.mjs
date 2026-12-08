import { config } from "dotenv";
config({ path: ".env.local" });

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { inArray } from "drizzle-orm";
import { blogArticles } from "../schema/database.ts";

const client = postgres(process.env.DATABASE_URL, { ssl: "require", prepare: false });
const db = drizzle(client);

// Disassociates the 2 Sepang-relocation blog articles from the Bahrain GP
// 2027 event row, per founder instruction (4 Dec 2026) — these articles
// describe the 2026 Sepang relocation specifically, not the real 2027
// Sakhir event, and are kept as generic (sportingEventId: null) history
// pieces rather than deleted, so they never silently re-attach to Bahrain
// GP again.
const IDS = [
  "d26fceae-b42a-4f01-8d0e-4e4c1f04f6dd", // Why Malaysia Built Sepang
  "947321bc-bc92-4bd7-9875-ae46c1e6cad4", // The Shortest Grand Prix in F1 History
];

const updated = await db
  .update(blogArticles)
  .set({ sportingEventId: null })
  .where(inArray(blogArticles.id, IDS))
  .returning({ id: blogArticles.id, title: blogArticles.title, sportingEventId: blogArticles.sportingEventId });

console.log("✓ Disassociated", updated.length, "articles from Bahrain GP:");
for (const r of updated) console.log("  -", r.title, "| sportingEventId:", r.sportingEventId);

await client.end();
